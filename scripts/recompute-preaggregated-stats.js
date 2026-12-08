#!/usr/bin/env node

/**
 * Precomputes Complete Outreach Telemetry Summary & Company Rollups.
 * Includes all interaction events per company, multi-attempt journey steppers,
 * and recent event feeds directly into `mail:reconciliation:stats`.
 *
 * This enables `/api/mail/stats` to serve 100% complete interactive data
 * in a single O(1) Redis read without command exhaustion.
 */

import { executeCommand, pipeline, k, hgetall } from '../src/lib/mail/redis.js';
import { formatIstTimestamp } from '../src/lib/mail/telegram.js';
import { decodeCity, isSecurityScanner } from '../src/lib/mail/classifier.js';

function computeEngagementScore(event) {
  let score = 0;
  if (event.event === 'prefetch' || event.is_prefetch) {
    score = 0;
  } else if (event.event === 'open') {
    score = event.client_class === 'apple_mpp' ? 0 : 1;
  } else if (event.event === 'click') {
    score = 3;
  } else if (event.event === 'resume_view') {
    score = 5;
  } else if (event.event === 'beacon_dwell') {
    score = Number(event.dwell_ms || 0) >= 30000 ? 2 : 1;
  } else if (event.event === 'download' || event.event === 'resume_download') {
    score = 3;
  }
  return score;
}

async function main() {
  console.log('🔄 Recomputing complete outreach telemetry rollups & events...');

  const rawTokens = await executeCommand('SMEMBERS', k('mail:index:messages'));
  const tokens = Array.isArray(rawTokens) ? rawTokens : [];
  console.log(`📊 Found ${tokens.length} total messages in Redis index.`);

  if (tokens.length === 0) {
    console.error('❌ No tokens found.');
    process.exit(1);
  }

  // Fetch all messages and events in chunks
  const CHUNK_SIZE = 100;
  const results = [];

  for (let c = 0; c < tokens.length; c += CHUNK_SIZE) {
    const chunk = tokens.slice(c, c + CHUNK_SIZE);
    const pipeCmds = [];
    for (const t of chunk) {
      pipeCmds.push(['HGETALL', k(`mail:m:${t}`)]);
      pipeCmds.push(['LRANGE', k(`mail:events:${t}`), 0, -1]);
    }
    const chunkRes = await pipeline(pipeCmds);
    results.push(...chunkRes);
  }

  // Fetch slug click statistics
  const slugScoresRaw = await executeCommand('ZREVRANGE', k('mail:stats:slug_clicks'), 0, -1, 'WITHSCORES');
  const slugRankings = [];
  if (Array.isArray(slugScoresRaw)) {
    for (let i = 0; i < slugScoresRaw.length; i += 2) {
      slugRankings.push({
        slug: slugScoresRaw[i],
        clicks: Number(slugScoresRaw[i + 1] || 0)
      });
    }
  }

  let totalSent = 0;
  let verifiedOpens = 0;
  let totalPrefetches = 0;
  let totalResumeViews = 0;
  let totalClicks = 0;
  let totalDownloads = 0;
  let totalDwellMs = 0;
  let totalBlocked = 0;
  let totalBounced = 0;
  let totalVoided = 0;

  const companyMap = new Map();
  const blockedCompanies = [];
  const quarantinedCompanyMap = new Map();
  const rawEvents = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const rawMsg = results[i * 2];
    const rawEventList = results[i * 2 + 1];

    const msg = Array.isArray(rawMsg)
      ? Object.fromEntries(Array.from({ length: Math.floor(rawMsg.length / 2) }, (_, idx) => [rawMsg[idx * 2], rawMsg[idx * 2 + 1]]))
      : (rawMsg && typeof rawMsg === 'object' ? rawMsg : {});

    const isBlocked = msg.status === 'blocked';
    const isBounced = msg.status === 'bounced';
    const isVoided = msg.status === 'voided';
    const isInactive = isBlocked || isBounced || isVoided;

    if (isInactive) {
      if (isBlocked) totalBlocked++;
      else if (isBounced) totalBounced++;
      else if (isVoided) totalVoided++;

      blockedCompanies.push({
        token,
        company: msg.company || 'Unknown Organisation',
        recipient: msg.recipient_email || msg.recipient || '',
        name: msg.recipient_name || '',
        track: msg.track || '',
        status: msg.status,
        reason: msg.bounce_reason || (
          msg.status === 'blocked' ? 'Domain Access Blocked' :
          msg.status === 'voided' ? 'Deleted in Bin (Voided for Retry)' :
          'Email Address Bounced'
        ),
        bounced_at: Number(msg.bounced_at || msg.voided_at || msg.created_at || 0),
        bounced_at_formatted: formatIstTimestamp(Number(msg.bounced_at || msg.voided_at || msg.created_at || 0))
      });
      continue;
    }

    totalSent++;
    const opens = Number(msg.opens || 0);
    const views = Number(msg.resume_views || 0);
    const clicks = Number(msg.clicks || 0);
    const downloads = Number(msg.downloads || 0);
    const dwellMs = Number(msg.total_dwell_ms || 0);

    const comp = msg.company || 'Unknown Organisation';
    const recipientEmail = msg.recipient_email || msg.recipient || '';
    const existingComp = companyMap.get(comp) || {
      company: comp,
      sent: 0,
      opened: 0,
      human_opens: 0,
      prefetches: 0,
      resume_viewed: 0,
      clicks: 0,
      downloads: 0,
      last_active: 0,
      first_sent: Number(msg.created_at || 0),
      recipients: [],
      active_attempts: [],
      click_timestamps: [],
      events: []
    };

    if (recipientEmail && !existingComp.recipients.includes(recipientEmail)) {
      existingComp.recipients.push(recipientEmail);
    }

    const eventJsonList = Array.isArray(rawEventList) ? rawEventList : [];
    let msgHumanOpens = 0;
    let msgHumanViews = 0;
    let msgHumanClicks = 0;
    let msgPrefetches = eventJsonList.length > 0 ? 0 : Number(msg.machine_prefetches || 0);

    for (const item of eventJsonList) {
      try {
        const parsed = typeof item === 'string' ? JSON.parse(item) : item;
        if (parsed.event === 'beacon_dwell') continue;
        parsed.token = token;
        parsed.company = msg.company;
        parsed.recipient = msg.recipient_email || msg.recipient;
        parsed.track = msg.track;
        parsed.city = parsed.city ? decodeCity(parsed.city) : '';
        parsed.ist_time = formatIstTimestamp(parsed.ts);

        const eventTs = Number(parsed.ts || 0);
        const msgCreated = Number(msg.created_at || 0);
        const deltaSec = msgCreated > 0 ? Math.max(0, (eventTs - msgCreated) / 1000) : (parsed.delta_sec || 0);
        parsed.delta_sec = Math.round(deltaSec);

        const scanner = isSecurityScanner(parsed.ua, parsed.ip_trunc, parsed.as_number, parsed.via);
        const isRapidScan = deltaSec > 0 && deltaSec < 30;

        if (parsed.event === 'prefetch' || parsed.is_prefetch || scanner || isRapidScan) {
          parsed.is_prefetch = true;
          if (!parsed.prefetch_type) {
            parsed.prefetch_type = scanner
              ? (parsed.event === 'click' ? 'scanner_link_detonation' : (parsed.event === 'resume_view' ? 'scanner_doc_detonation' : 'security_scanner'))
              : 'bot_rapid_scan';
          }
          msgPrefetches++;
        } else if (parsed.event === 'open') {
          const proxy = parsed.client_class === 'gmail_proxy' || parsed.client_class === 'apple_mpp';
          if (proxy && deltaSec < 60) {
            parsed.is_prefetch = true;
            parsed.prefetch_type = parsed.client_class === 'gmail_proxy' ? 'gmail_prefetch' : 'apple_prefetch';
            msgPrefetches++;
          } else {
            parsed.is_human_open = true;
            msgHumanOpens++;
          }
        } else if (parsed.event === 'resume_view') {
          msgHumanViews++;
        } else if (parsed.event === 'click') {
          msgHumanClicks++;
        }

        parsed.engagement_score = computeEngagementScore(parsed);

        if (eventTs > existingComp.last_active) {
          existingComp.last_active = eventTs;
        }
        if (parsed.event === 'click' && eventTs > 0 && !parsed.is_prefetch) {
          existingComp.click_timestamps.push(eventTs);
        }

        existingComp.events.push(parsed);
        rawEvents.push(parsed);
      } catch (_) {}
    }

    const effectiveHumanOpens = (eventJsonList.length > 0) ? msgHumanOpens : Math.max(0, opens - msgPrefetches);
    const effectiveHumanViews = (eventJsonList.length > 0) ? msgHumanViews : Math.max(0, views);
    const effectiveHumanClicks = (eventJsonList.length > 0) ? msgHumanClicks : Math.max(0, clicks);
    const isHumanOpened = effectiveHumanOpens > 0 || effectiveHumanViews > 0 || effectiveHumanClicks > 0 || downloads > 0;
    if (isHumanOpened) {
      verifiedOpens++;
    }
    totalPrefetches += msgPrefetches;
    totalResumeViews += effectiveHumanViews;
    totalClicks += effectiveHumanClicks;
    totalDownloads += downloads;
    totalDwellMs += dwellMs;

    const msgLastEvent = Math.max(Number(msg.last_event_at || 0), Number(msg.last_opened_at || 0));
    if (msgLastEvent > existingComp.last_active) {
      existingComp.last_active = msgLastEvent;
    }

    existingComp.active_attempts.push({
      token,
      recipient: recipientEmail,
      name: msg.recipient_name || '',
      track: msg.track || '',
      status: msg.status,
      opens,
      human_opens: effectiveHumanOpens,
      prefetches: msgPrefetches,
      views: effectiveHumanViews,
      clicks: effectiveHumanClicks,
      downloads,
      created_at: Number(msg.created_at || 0),
      created_at_formatted: formatIstTimestamp(Number(msg.created_at || 0))
    });

    existingComp.sent++;
    if (isHumanOpened) existingComp.opened++;
    existingComp.human_opens = (existingComp.human_opens || 0) + effectiveHumanOpens;
    existingComp.prefetches = (existingComp.prefetches || 0) + msgPrefetches;
    existingComp.resume_viewed += effectiveHumanViews;
    existingComp.clicks += effectiveHumanClicks;
    existingComp.downloads += downloads;

    companyMap.set(comp, existingComp);
  }

  // Quarantined and journey consolidation
  for (const b of blockedCompanies) {
    const compName = b.company;
    const existing = quarantinedCompanyMap.get(compName) || {
      company: compName,
      status: b.status,
      attempts: [],
      last_bounced_at: 0
    };
    existing.attempts.push(b);
    if (b.bounced_at > existing.last_bounced_at) {
      existing.last_bounced_at = b.bounced_at;
      existing.status = b.status;
    }
    quarantinedCompanyMap.set(compName, existing);
  }

  for (const comp of companyMap.values()) {
    const clickTimes = (comp.click_timestamps || []).sort((a, b) => a - b);
    const hasScannerEvents = (comp.events || []).some(
      (e) => e.is_prefetch && (e.prefetch_type?.includes('scanner') || e.prefetch_type === 'security_scanner')
    );

    if (clickTimes.length >= 5) {
      const spanMs = clickTimes[clickTimes.length - 1] - clickTimes[0];
      if (spanMs < 10000 || hasScannerEvents) {
        comp.is_security_scanner = true;
      }
    } else if (hasScannerEvents && comp.clicks > 0 && comp.resume_viewed === 0) {
      comp.is_security_scanner = true;
    }

    const priorQuarantined = blockedCompanies.filter((b) => b.company === comp.company);
    if (priorQuarantined.length > 0) {
      comp.prior_quarantined = priorQuarantined.map((b) => ({
        token: b.token,
        recipient: b.recipient,
        name: b.name,
        track: b.track,
        status: b.status,
        reason: b.reason,
        date_formatted: b.bounced_at_formatted
      }));
    }

    const allAttempts = [];
    for (const pq of priorQuarantined) {
      allAttempts.push({
        token: pq.token,
        recipient: pq.recipient,
        name: pq.name,
        track: pq.track,
        status: pq.status,
        is_active: false,
        reason: pq.reason,
        created_at: pq.bounced_at,
        created_at_formatted: pq.bounced_at_formatted,
        opens: 0,
        clicks: 0,
        resume_views: 0
      });
    }
    for (const act of (comp.active_attempts || [])) {
      allAttempts.push({
        token: act.token,
        recipient: act.recipient,
        name: act.name,
        track: act.track,
        status: act.status,
        is_active: true,
        reason: null,
        created_at: act.created_at,
        created_at_formatted: act.created_at_formatted,
        opens: act.opens,
        human_opens: act.human_opens,
        prefetches: act.prefetches,
        clicks: act.clicks,
        resume_views: act.views
      });
    }
    allAttempts.sort((a, b) => (a.created_at || 0) - (b.created_at || 0));
    comp.attempts_journey = allAttempts.map((att, idx) => ({
      step: idx + 1,
      ...att
    }));

    if (comp.clicks > 0 || comp.resume_viewed > 0 || comp.downloads > 0) {
      comp.confidence_tier = 'high';
      comp.confidence_label = 'Confirmed Read';
      comp.confidence_variant = 'emerald';
      comp.confidence_tooltip = 'High confidence: Recruiter clicked showcase links or inspected resume';
    } else if ((comp.human_opens || 0) > 0) {
      comp.confidence_tier = 'medium';
      comp.confidence_label = 'Probable Read';
      comp.confidence_variant = 'amber';
      comp.confidence_tooltip = 'Medium confidence: Email opened > 60s post-send';
    } else if ((comp.prefetches || 0) > 0) {
      comp.confidence_tier = 'low';
      comp.confidence_label = 'Prefetched';
      comp.confidence_variant = 'blue';
      comp.confidence_tooltip = 'Automated: Cached by Google Image Proxy or security scanner upon delivery';
    } else {
      comp.confidence_tier = 'unopened';
      comp.confidence_label = 'Unopened';
      comp.confidence_variant = 'muted';
      comp.confidence_tooltip = 'Delivered to inbox, pending recruiter opening';
    }

    const retryCount = priorQuarantined.length;
    const activeCount = (comp.recipients || []).length;
    if (retryCount > 0) {
      comp.journey_type = 'retry_success';
      comp.journey_badge = {
        type: 'retry_success',
        label: `${retryCount} Retried`,
        variant: 'amber',
        tooltip: `${retryCount} prior failed attempt(s) replaced by current active recipient`
      };
    } else if (activeCount > 1) {
      comp.journey_type = 'multi_contact';
      comp.journey_badge = {
        type: 'multi_contact',
        label: `${activeCount} Contacts`,
        variant: 'blue',
        tooltip: `${activeCount} active recruiter contacts reached at this company`
      };
    } else {
      comp.journey_type = 'single';
      comp.journey_badge = {
        type: 'single',
        label: 'Direct',
        variant: 'emerald',
        tooltip: 'Direct delivery on first attempt'
      };
    }
    delete comp.active_attempts;
  }

  const companyRollups = Array.from(companyMap.values())
    .sort((a, b) => {
      const aActive = a.last_active || 0;
      const bActive = b.last_active || 0;
      if (aActive > 0 && bActive > 0) {
        if (bActive !== aActive) return bActive - aActive;
        return a.company.localeCompare(b.company);
      }
      if (aActive > 0 && bActive === 0) return -1;
      if (aActive === 0 && bActive > 0) return 1;
      return a.company.localeCompare(b.company);
    })
    .map(c => {
      const sortedEvents = (c.events || []).sort((a, b) => (b.ts || 0) - (a.ts || 0));
      return {
        ...c,
        events: sortedEvents,
        last_active_formatted: c.last_active > 0 ? formatIstTimestamp(c.last_active) : 'Pending'
      };
    });

  rawEvents.sort((a, b) => (b.ts || 0) - (a.ts || 0));

  const openRatePercent = totalSent > 0 ? Number(((verifiedOpens / totalSent) * 100).toFixed(1)) : 0;
  const avgDwellSeconds = totalResumeViews > 0 ? Math.round(totalDwellMs / totalResumeViews / 1000) : 0;

  const quarantinedCompanies = Array.from(quarantinedCompanyMap.values())
    .map(qc => ({
      ...qc,
      attempts: qc.attempts
        .sort((a, b) => (a.bounced_at || 0) - (b.bounced_at || 0))
        .map((att, idx) => ({
          step: idx + 1,
          ...att
        })),
      last_bounced_at_formatted: formatIstTimestamp(qc.last_bounced_at)
    }))
    .sort((a, b) => (b.last_bounced_at || 0) - (a.last_bounced_at || 0));

  const existingStats = (await hgetall(k('mail:reconciliation:stats'))) || {};

  console.log(`\n📈 Recomputed Metrics:`);
  console.log(`   • Companies in Rollups: ${companyRollups.length}`);
  console.log(`   • Total Raw Events:     ${rawEvents.length}`);
  console.log(`   • Verified Opens:       ${verifiedOpens}`);
  console.log(`   • Total Clicks:         ${totalClicks}`);
  console.log(`   • Resume Views:         ${totalResumeViews}`);

  // Test FourKites specifically
  const fk = companyRollups.find(c => c.company.toLowerCase() === 'fourkites');
  if (fk) {
    console.log(`   🎯 FourKites Events:    ${fk.events.length}`);
  }

  // Update mail:reconciliation:stats in Redis
  console.log('\n💾 Writing pre-aggregated rollups, events & journeys to Redis...');
  const fields = [
    'company_rollups', JSON.stringify(companyRollups),
    'slug_rankings', JSON.stringify(slugRankings),
    'blocked_companies', JSON.stringify(blockedCompanies),
    'quarantined_companies', JSON.stringify(quarantinedCompanies),
    'recent_events', JSON.stringify(rawEvents.slice(0, 100)),
    'total_sent', String(totalSent),
    'verified_opens', String(verifiedOpens),
    'open_rate_percent', String(openRatePercent),
    'machine_prefetches', String(totalPrefetches),
    'total_raw_opens', String(verifiedOpens + totalPrefetches),
    'total_resume_views', String(totalResumeViews),
    'total_clicks', String(totalClicks),
    'total_downloads', String(totalDownloads),
    'avg_dwell_seconds', String(avgDwellSeconds),
    'total_blocked', String(totalBlocked),
    'total_bounced', String(totalBounced),
    'total_voided', String(totalVoided),
    'total_inactive', String(totalBlocked + totalBounced + totalVoided),
    'total_companies', String(companyRollups.length),
    'updated_at', new Date().toISOString()
  ];

  await executeCommand('HSET', k('mail:reconciliation:stats'), ...fields);
  console.log('✅ Successfully updated mail:reconciliation:stats in Redis!');
}

main().catch(err => {
  console.error('❌ Error executing precompute script:', err);
  process.exit(1);
});

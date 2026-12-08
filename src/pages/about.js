import AnimatedText from "@/components/shared/AnimatedText.js";
import Layout from "@/components/layout/Layout.js";
import TransitionEffect from "@/components/layout/TransitionEffect.js";
import Image from "next/image";
import Link from "next/link";
import profilePic from "../../public/images/profile/urva.png";
import Seo from "@/components/seo/Seo.js";
import Education from "@/components/sections/Education.js";
import Experience from "@/components/sections/Experience.js";
import Skills from "@/components/sections/Skills.js";
import SectionHeading from "@/components/shared/SectionHeading.js";
import { BorderBeam } from "@/vendor/magicui/border-beam";
import {
  GraduationCap,
  Award,
  MapPin,
  Mail,
  Phone,
  Code2,
  Briefcase,
  Trophy,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function About() {
  return (
    <>
      <Seo
        title="About Urva Yogeshkumar Gandhi | Java Full-Stack Developer &amp; Applied AI Engineer"
        description="About Urva Yogeshkumar Gandhi, B.Tech CSE at Nirma University (CGPA 8.84/10, Minor in Adaptive AI). Java, Spring Boot, Applied AI and Open Source Contributor."
        path="/about"
        keywords={[
          "about Urva Yogeshkumar Gandhi",
          "Urva Yogeshkumar Gandhi biography",
          "Urva Yogeshkumar Gandhi Nirma University",
        ]}
        breadcrumb="About"
      />
      <TransitionEffect />
      <main className="flex w-full flex-col items-center justify-center text-dark dark:text-light pt-24 pb-16">
        <Layout className="pt-16">
          <div className="w-full flex justify-center mb-12 sm:mb-8">
            <SectionHeading
              title="About Me"
              subTitle="BIOGRAPHY &amp; EXPERTISE"
              theme="emerald"
            />
          </div>

          <AnimatedText
            text="Engineering Solutions with Purpose!"
            className="mb-16 lg:!text-6xl sm:!text-5xl xs:!text-3xl text-center"
          />

          <div className="grid w-full grid-cols-8 gap-16 lg:gap-10 sm:gap-8 md:grid-cols-1">
            {/* Biography Column */}
            <div className="col-span-5 flex flex-col items-start justify-start md:col-span-8">
              <h1 className="text-3xl font-extrabold uppercase text-dark/85 dark:text-light/85 mb-4 flex items-center gap-2">
                <span>About Urva Yogeshkumar Gandhi</span>
              </h1>

              <p className="font-medium leading-relaxed mb-4 text-dark/80 dark:text-light/80 text-base">
                I&apos;m <strong>Urva Yogeshkumar Gandhi</strong>, a final-year Computer
                Science &amp; Engineering undergraduate at{" "}
                <strong>Institute of Technology, Nirma University</strong>{" "}
                (Minor: Adaptive AI, CGPA: 8.84/10, Class of 2027). I build Java
                and Spring Boot backends, full-stack web applications and
                applied AI systems, and I contribute to open source projects.
              </p>

              <p className="font-medium leading-relaxed mb-6 text-dark/80 dark:text-light/80 text-base">
                My core stack covers{" "}
                <strong>
                  Java, Spring Boot, Spring Security, Node.js, Express.js, React
                  19, Next.js, PostgreSQL, MongoDB and Docker
                </strong>{" "}
                alongside{" "}
                <strong>
                  PyTorch, TensorFlow, Scikit-learn, HuggingFace, CrewAI,
                  LangChain, Gemini, RAG and LoRA/QLoRA
                </strong>
                .
              </p>

              <h2 className="text-xl font-bold text-primary dark:text-primaryDark mb-3 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                <span>Work Experience &amp; Open Source</span>
              </h2>
              <div className="space-y-3 mb-6 w-full text-sm">
                <div className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <p className="font-medium leading-relaxed text-dark/80 dark:text-light/80">
                    <strong>MozarkAI Optics Framework (Open Source)</strong>{" "}
                    (Dec 2026 – Present): Enabled driverless API-only execution
                    in <code>optics live</code> (Python, PR #1588) by decoupling
                    API and flow-control keywords from UI drivers, gating
                    device-only actions with structured error codes
                    (E0104/E0501) and adding pytest unit tests.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <p className="font-medium leading-relaxed text-dark/80 dark:text-light/80">
                    <strong>Apache Fineract (Open Source)</strong> (Nov 2026 –
                    Present): Shipped 6 merged PRs (#7031, #7034, #7046, #7049,
                    #7067, #7201) in Java migrating raw SQL queries to type-safe
                    QueryDSL across core email and external-service modules (94/94
                    automated CI checks passed).
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <p className="font-medium leading-relaxed text-dark/80 dark:text-light/80">
                    <strong>Backend Developer Intern at Kautilyam</strong>,
                    Surat, India (May 2026 – Jun 2026): Engineered scalable
                    backend services, business logic and data-processing
                    workflows using Java, Spring Boot and MongoDB, and
                    optimised MongoDB schemas integrated with ReactJS modules.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <p className="font-medium leading-relaxed text-dark/80 dark:text-light/80">
                    <strong>
                      Freelance Software Engineer at MyMediVault
                    </strong>{" "}
                    (Jan 2026 – Apr 2026): Built and deployed a live
                    multi-tenant hospital records platform (mymedivault.in)
                    across Node.js/Express, React/TypeScript, Kotlin Android and
                    Python/FastAPI on MongoDB, Redis and DigitalOcean storage.
                  </p>
                </div>
              </div>

              <h2 className="text-xl font-bold text-primary dark:text-primaryDark mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                <span>Featured Projects &amp; Hackathon Victories</span>
              </h2>
              <ul className="space-y-3 font-medium text-dark/80 dark:text-light/80 mb-6 w-full text-sm">
                <li className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <strong className="text-dark dark:text-light text-base block mb-1">
                    CoinTrack (Multi-Broker Finance Platform, Aug 2025 – May
                    2026):
                  </strong>
                  Brings equities, mutual funds, gold, FD, PPF and EPF across
                  Zerodha, Angel One and Upstox into one live P&amp;L dashboard.
                  Built with Java 21, Spring Boot, Spring Security, Next.js,
                  MongoDB Atlas and Docker, featuring 45+ REST endpoints across
                  8 modules, 15-minute background synchronisation, Google OAuth
                  2.0 SSO, mandatory TOTP 2FA, AES-256-GCM encryption, JWT
                  refresh-token rotation, Caffeine token blacklisting, Bucket4j
                  rate limiting and 41 financial calculators.
                </li>
                <li className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <strong className="text-dark dark:text-light text-base block mb-1">
                    Agent Paperpal (Agentic AI Manuscript Formatter, Mar 2026):
                  </strong>
                  Led a 5-member team to build a 4-agent CrewAI and Google
                  Gemini 2.5 Flash pipeline with a React 19 web app, Microsoft
                  Word Add-in (Office.js) and 7-dimensional compliance scoring
                  across APA, IEEE, Vancouver, Springer and Chicago styles. Won{" "}
                  <span className="text-primary dark:text-primaryDark font-bold">
                    Track Runner-Up at HACKaMINeD &apos;26
                  </span>{" "}
                  (400+ teams, 2,300+ registrations).
                </li>
                <li className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <strong className="text-dark dark:text-light text-base block mb-1">
                    FleetFlow (Fleet &amp; Logistics Management System, Mar
                    2026):
                  </strong>
                  Centralises fleet dispatch, vehicle lifecycle tracking,
                  maintenance logs and role-based operations with 9 modules, 30+
                  APIs, TypeScript, Node.js, Express.js, React 19, PostgreSQL,
                  Prisma ORM, 4-role RBAC, immutable audit logs, real-time
                  Socket.IO updates and Docker Compose deployment. Won{" "}
                  <span className="text-primary dark:text-primaryDark font-bold">
                    2nd Runner-Up at Odoo × Gujarat Vidyapith Hackathon &apos;26
                  </span>
                  .
                </li>
                <li className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <strong className="text-dark dark:text-light text-base block mb-1">
                    RWEsearch (Healthcare Analytics Platform, Aug 2025 – Sep
                    2025):
                  </strong>
                  Dockerised Python and Streamlit platform predicting 30-, 60-
                  and 90-day hospital readmissions across Logistic Regression,
                  Random Forest, XGBoost and Deep Learning with ROC curves,
                  feature importance, treatment cost analysis and a Smart Model
                  Loader. Won{" "}
                  <span className="text-primary dark:text-primaryDark font-bold">
                    1st Place at Health AI Innovation Hackathon 2025
                  </span>{" "}
                  (140+ teams).
                </li>
                <li className="p-4 rounded-2xl bg-dark/5 dark:bg-light/5 border border-dark/10 dark:border-light/10">
                  <strong className="text-dark dark:text-light text-base block mb-1">
                    CodeGuardian (AI Code Vulnerability Detection System):
                  </strong>
                  Scans source codebases using fine-tuned CodeBERT and
                  GraphCodeBERT models with LoRA/QLoRA adaptation, HuggingFace
                  embeddings and FAISS vector indexing to flag security flaws
                  and suggest fixes mapped to CWE/CVE categories.
                </li>
              </ul>

              <p className="font-medium leading-relaxed text-dark/80 dark:text-light/80 text-sm">
                I have solved <strong>350+ DSA problems on LeetCode</strong>{" "}
                (Contest Rating 1607, Top 22.84%), hold a Pupil rating on
                Codeforces (Max Rating 1307) and am 1-star Rated on CodeChef
                (1264).
              </p>
            </div>

            {/* Profile Image & Verified Quick Facts */}
            <div className="col-span-3 flex flex-col items-center justify-start md:col-span-8">
              <div className="relative h-max rounded-3xl border border-dark/10 bg-light/80 p-6 dark:border-light/10 dark:bg-dark/80 backdrop-blur-md shadow-2xl w-full max-w-sm overflow-hidden">
                <BorderBeam
                  size={220}
                  duration={10}
                  delay={0}
                  colorFrom="#58E6D9"
                  colorTo="#8B5CF6"
                />
                <Image
                  src={profilePic}
                  alt="Urva Yogeshkumar Gandhi"
                  className="h-auto w-full rounded-2xl object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 384px"
                  priority
                />
              </div>

              <div className="mt-8 w-full rounded-3xl border border-dark/10 bg-light/80 p-6 dark:border-light/10 dark:bg-dark/80 backdrop-blur-md text-sm space-y-3 shadow-xl">
                <div className="flex items-center gap-2 pb-2 border-b border-dark/10 dark:border-light/10">
                  <Sparkles className="w-5 h-5 text-primary dark:text-primaryDark" />
                  <h3 className="font-bold text-base text-dark dark:text-light">
                    Verified Academic Details
                  </h3>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-primary dark:text-primaryDark flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-dark dark:text-light">
                      Institute:
                    </span>{" "}
                    Nirma University (2023 - 2027)
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-primary dark:text-primaryDark flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-dark dark:text-light">
                      Degree &amp; CGPA:
                    </span>{" "}
                    B.Tech CSE (Minor: Adaptive AI) • <strong>8.84 / 10</strong>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary dark:text-primaryDark flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-dark dark:text-light">
                      Location:
                    </span>{" "}
                    Ahmedabad, Gujarat, India - 380051
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-dark/10 dark:border-light/10">
                  <Mail className="w-4 h-4 text-primary dark:text-primaryDark flex-shrink-0 mt-0.5" />
                  <div className="space-y-1 font-mono text-xs min-w-0">
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                        Personal Email
                      </span>
                      <strong className="text-dark dark:text-light break-all">
                        urvagandhi24@gmail.com
                      </strong>
                    </div>
                    <div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                        University Email
                      </span>
                      <span className="text-dark/80 dark:text-light/80 break-all">
                        23bce078@nirmauni.ac.in
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-dark/10 dark:border-light/10">
                  <Phone className="w-4 h-4 text-primary dark:text-primaryDark flex-shrink-0 mt-0.5" />
                  <div className="font-mono text-xs text-dark dark:text-light font-bold">
                    +91 8866241204
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 w-full">
            <Skills />
          </div>

          <div className="mt-20 w-full">
            <Experience />
          </div>

          <div className="mt-20 w-full">
            <Education />
          </div>
        </Layout>
      </main>
    </>
  );
}

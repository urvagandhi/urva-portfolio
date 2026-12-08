import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <meta charSet="utf-8" />

        {/* Google Fonts preconnect for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Theme color for browser chrome */}
        <meta
          name="theme-color"
          content="#ffffff"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#1b1b1b"
          media="(prefers-color-scheme: dark)"
        />

        {/* Brand Discoverability & Meta Tags */}
        <meta name="application-name" content="Urva Yogeshkumar Gandhi Portfolio" />
        <meta
          name="apple-mobile-web-app-title"
          content="Urva Yogeshkumar Gandhi Portfolio"
        />
        <meta name="author" content="Urva Yogeshkumar Gandhi" />
        <meta
          name="keywords"
          content="Urva Yogeshkumar Gandhi, Urva Yogeshkumar Gandhi Portfolio, Urva Yogeshkumar Gandhi, Nirma University, Java Spring Boot, AI Engineer, Full Stack Engineer, urvagandhi.tech, urvagandhi-portfolio.vercel.app"
        />

        {/* Machine Resource Links for AI Agents */}
        <link rel="llms-txt" type="text/plain" href="/llms.txt" />
        <link
          rel="mcp-server"
          type="application/json"
          href="/.well-known/mcp"
        />
        <link rel="openapi" type="application/json" href="/openapi.json" />
        <link
          rel="agent-instructions"
          type="text/markdown"
          href="/.well-known/agent-instructions"
        />

        {/* OpenGraph & Twitter default metadata */}
        <meta property="og:site_name" content="Urva Yogeshkumar Gandhi Portfolio" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@urvagandhi" />

        {/* Schema.org JSON-LD Structured Data for Brand Discoverability */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://urvagandhi.tech/#person",
                  name: "Urva Yogeshkumar Gandhi",
                  alternateName: [
                    "Urva Yogeshkumar Gandhi",
                    "Urva Yogeshkumar Gandhi Portfolio",
                    "Urva Yogeshkumar Gandhi Nirma University",
                    "Urva Yogeshkumar Gandhi Developer",
                  ],
                  url: "https://urvagandhi.tech",
                  image: "https://urvagandhi.tech/images/profile/urva.png",
                  telephone: "+91 8866241204",
                  email: "urvagandhi24@gmail.com",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress:
                      "S-308, Venus Parkland, Near Vejalpur Police Chowki, Vejalpur",
                    addressLocality: "Ahmedabad",
                    addressRegion: "Gujarat",
                    postalCode: "380051",
                    addressCountry: "IN",
                  },
                  alumniOf: {
                    "@type": "EducationalOrganization",
                    name: "Institute of Technology, Nirma University",
                    url: "https://www.nirmauni.ac.in/",
                  },
                  jobTitle:
                    "Java-Focused Full-Stack Developer | Applied AI Engineer | Open Source Contributor",
                  sameAs: [
                    "https://urvagandhi-portfolio.vercel.app",
                    "https://github.com/urvagandhi",
                    "https://linkedin.com/in/urva-gandhi",
                    "https://leetcode.com/u/urva_gandhi",
                    "https://codeforces.com/profile/Urva_Gandhi",
                    "https://www.codechef.com/users/urva_gandhi",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://urvagandhi.tech/#website",
                  url: "https://urvagandhi.tech",
                  name: "Urva Yogeshkumar Gandhi Portfolio",
                  alternateName: [
                    "Urva Yogeshkumar Gandhi Developer Portfolio",
                    "Urva Yogeshkumar Gandhi Personal Website",
                    "Urva Yogeshkumar Gandhi Tech Portfolio",
                  ],
                  publisher: {
                    "@id": "https://urvagandhi.tech/#person",
                  },
                },
                {
                  "@type": "ProfilePage",
                  "@id": "https://urvagandhi.tech/#profilepage",
                  url: "https://urvagandhi.tech",
                  name: "Urva Yogeshkumar Gandhi Official Portfolio & Developer Profile",
                  mainEntity: {
                    "@id": "https://urvagandhi.tech/#person",
                  },
                },
              ],
            }),
          }}
        />
      </Head>
      <body>
        {/* Always-in-DOM semantic content for agent text extraction.
            Uses position:absolute + clip-rect to be invisible to sighted users
            but fully parseable by any HTTP agent doing text extraction on the HTML.
            Unlike <noscript>, this is ALWAYS in the DOM regardless of JS state. */}
        <article
          id="agent-readable-content"
          style={{
            position: "absolute",
            width: "1px",
            height: "1px",
            padding: 0,
            margin: "-1px",
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            borderWidth: 0,
          }}
          aria-hidden="true"
        >
          <h1>
            Urva Yogeshkumar Gandhi | Java-Focused Full-Stack Developer, Applied AI Engineer
            &amp; Open Source Contributor
          </h1>
          <p>
            Official developer portfolio, API platform and MCP server for Urva
            Gandhi. Final-year Computer Science &amp; Engineering undergraduate
            at Nirma University (Minor in Adaptive AI, CGPA 8.84/10, Aug 2023 -
            Present, Class of 2027). Java-focused full-stack developer, applied
            AI engineer and open source contributor (Apache Fineract, MozarkAI
            Optics Framework).
          </p>
          <h2>What This Site Is</h2>
          <p>
            The official personal portfolio, developer documentation portal,
            public REST API and Model Context Protocol (MCP) server for Urva
            Gandhi.
          </p>
          <h2>Who This Site Is For</h2>
          <p>
            Technical recruiters, engineering managers, hiring teams, CTOs,
            software developers and autonomous AI agents seeking Java backend
            engineers, full-stack developers and applied AI engineers.
          </p>
          <h2>Contact Information</h2>
          <p>
            Email: urvagandhi24@gmail.com | Academic Email:
            23bce078@nirmauni.ac.in | Phone: +91 8866241204 | GitHub:
            https://github.com/urvagandhi | LinkedIn:
            https://linkedin.com/in/urva-gandhi | Address: Ahmedabad, Gujarat,
            India
          </p>
          <h2>Pricing &amp; Availability</h2>
          <p>
            Public REST API &amp; MCP Server: Free ($0) open access (Rate limit:
            100 requests/min). Hiring Availability: Open for Full-Time
            Backend, Full-Stack and Applied AI Engineering roles.
          </p>
          <h2>Featured Projects</h2>
          <p>
            1. CoinTrack - Multi-Broker Finance Platform (Aug 2025 - May 2026):
            Java 21, Spring Boot, Spring Security, Next.js, MongoDB Atlas,
            Docker, 45+ REST endpoints across 8 modules, Google OAuth 2.0 SSO,
            TOTP 2FA, AES-256-GCM encryption, JWT refresh-token rotation,
            Caffeine token blacklisting, Bucket4j rate limiting and 41 financial
            calculators. Repository: https://github.com/urvagandhi/cointrack
          </p>
          <p>
            2. Agent Paperpal - Agentic AI Manuscript Formatter (Mar 2026, Track
            Runner-Up HACKaMINeD &apos;26): 4-agent CrewAI and Google Gemini 2.5
            Flash pipeline, React 19 web app, Microsoft Word Add-in (Office.js)
            and 7-dimensional compliance scoring.
          </p>
          <p>
            3. FleetFlow - Fleet &amp; Logistics Management System (Mar 2026,
            2nd Runner-Up Odoo x Gujarat Vidyapith Hackathon &apos;26): 9
            modules, 30+ APIs, TypeScript, Node.js, Express.js, React 19,
            PostgreSQL, Prisma ORM, 4-role RBAC, immutable audit logs, Socket.IO
            and Docker Compose. Repository:
            https://github.com/urvagandhi/Odoo-Hackathon-26
          </p>
          <p>
            4. RWEsearch - Healthcare Analytics Platform (Aug 2025 - Sep 2025,
            1st Place Health AI Innovation Hackathon 2025): Dockerised Python
            and Streamlit platform predicting 30-, 60- and 90-day hospital
            readmissions. Repository:
            https://github.com/urvagandhi/RWEsearch-Hackathon
          </p>
          <p>
            5. CodeGuardian - AI Code Vulnerability Detection System: Fine-tuned
            CodeBERT and GraphCodeBERT with LoRA/QLoRA, HuggingFace embeddings
            and FAISS vector indexing. Repository:
            https://github.com/Harsh204k/codeGuardian
          </p>
          <h2>Hackathon Awards &amp; Competitive Programming</h2>
          <p>
            1st Place: Health AI Innovation Hackathon 2025 (140+ teams). Track
            Runner-Up: HACKaMINeD 2026 (400+ teams, 2,300+ registrations). 2nd
            Runner-Up: Odoo x Gujarat Vidyapith Hackathon 2026. Round 2: Adobe
            India Connecting the Dots Hackathon 2025. LeetCode Contest Rating
            1607 (Top 22.84%, 350+ DSA problems solved). Codeforces Pupil (Max
            Rating 1307). CodeChef 1-star Rated (1264).
          </p>
          <h2>Education</h2>
          <p>
            B.Tech Computer Science &amp; Engineering (Minor in Adaptive AI),
            Nirma University (Aug 2023 - Present, Class of 2027), CGPA: 8.84/10.
            HSC: Advait Vidhyaniketan (Jul 2021 - May 2023, 99.28 percentile).
            SSC: Swami Vivekanand School (May 2021, 96.92 percentile).
          </p>
          <h2>Technical Skills</h2>
          <p>
            Languages: Java, Python, JavaScript, C++. Backend &amp; Frameworks:
            Spring Boot, Spring Security, Node.js, Express.js, React 19,
            Next.js, Tailwind CSS, REST APIs. AI / ML: PyTorch, TensorFlow,
            Scikit-learn, HuggingFace, Transformers, CrewAI, LangChain, Gemini,
            OpenAI APIs, RAG, LoRA/QLoRA. Databases: PostgreSQL, MongoDB, MySQL.
            Tools &amp; Concepts: Docker, Git, Maven, Postman, Linux, CI/CD,
            DSA, OOP, Microservices, RBAC, JWT/OAuth.
          </p>
          <h2>Experience &amp; Open Source</h2>
          <p>
            MozarkAI Optics Framework (Open Source Contributor, Dec 2026 -
            Present, PR #1588 Python). Apache Fineract (Open Source Contributor,
            Nov 2026 - Present, 6 merged Java QueryDSL PRs). Kautilyam (Backend
            Developer Intern, Surat, India, May 2026 - Jun 2026). MyMediVault
            (Freelance Software Engineer, End-to-End Delivery, Jan 2026 - Apr
            2026, https://mymedivault.in/).
          </p>
          <h2>Navigation &amp; Agent Resources</h2>
          <p>
            LLM Index: /llms.txt | Full Context: /llms-full.txt | OpenAPI:
            /openapi.json | MCP: /.well-known/mcp | Sitemap: /sitemap.xml |
            Docs: /docs | About: /about | Contact: /contact | Privacy: /privacy
          </p>
          <h2>Key Differentiation</h2>
          <p>
            Nirma University CSE (Minor in Adaptive AI), CGPA 8.84/10. Open
            source contributor at Apache Fineract and MozarkAI. 3x Hackathon
            Winner. 350+ LeetCode problems solved (Rating 1607, Top 22.84%).
          </p>
        </article>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

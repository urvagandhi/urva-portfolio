import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import LiIcon from "../shared/LiIcon";
import SectionHeading from "../shared/SectionHeading";

const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
          {position}{" "}
          {companyLink ? (
            <a
              href={companyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary dark:text-primaryDark hover:underline"
            >
              @{company}
            </a>
          ) : (
            <span className="text-primary dark:text-primaryDark">
              @{company}
            </span>
          )}
        </h3>
        <span className="capitalize text-dark/75 font-medium dark:text-light/50 xs:text-sm">
          {time}
          {address ? ` | ${address}` : ""}
        </span>
        <div className="font-medium w-full md:text-sm mt-2">{work}</div>
      </motion.div>
    </li>
  );
};

const Internship = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
    layoutEffect: false,
  });

  return (
    <div className="my-64">
      <div className="w-full flex justify-center mb-32 md:mb-16">
        <SectionHeading
          title="Experience & Open Source"
          subTitle="WORK & CONTRIBUTIONS"
          theme="purple"
        />
      </div>

      <div ref={ref} className="relative w-[75%] mx-auto lg:w-[90%] md:w-full">
        <motion.div
          className="absolute left-9 top-0 w-[4px] md:w-[2px] md:left-[30px] xs:left-[20px] h-full bg-dark dark:bg-primaryDark origin-top"
          style={{ scaleY: scrollYProgress }}
        />
        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          <Details
            position="Open Source Contributor"
            company="MozarkAI Optics Framework"
            companyLink="https://github.com/mozarkai/optics-framework"
            time="Dec 2026 – Present"
            address="Remote"
            work={
              <ul className="list-disc ml-4 space-y-1">
                <li>
                  Enabled driverless API-only execution in{" "}
                  <code>optics live</code> (Python, PR #1588) by decoupling API
                  and flow-control keywords from UI drivers.
                </li>
                <li>
                  Gated device-only actions with structured error codes
                  (<code>E0104</code>/<code>E0501</code>) and added pytest unit
                  tests.
                </li>
              </ul>
            }
          />

          <Details
            position="Open Source Contributor"
            company="Apache Fineract (Core Banking Platform)"
            companyLink="https://github.com/apache/fineract"
            time="Nov 2026 – Present"
            address="Remote"
            work={
              <ul className="list-disc ml-4 space-y-1">
                <li>
                  Shipped 6 merged PRs (#7031, #7034, #7046, #7049, #7067 and
                  #7201) in Java migrating raw SQL queries to type-safe QueryDSL
                  across core email and external-service modules.
                </li>
                <li>
                  Strengthened compile-time type safety and query
                  maintainability with 94/94 automated CI checks passing.
                </li>
              </ul>
            }
          />

          <Details
            position="Backend Developer Intern"
            company="Kautilyam (IT Product & Services)"
            time="May 2026 – Jun 2026"
            address="Surat, India"
            work={
              <ul className="list-disc ml-4 space-y-1">
                <li>
                  Engineered scalable backend services, business logic and
                  data-processing workflows using Java, Spring Boot and MongoDB
                  for production web applications.
                </li>
                <li>
                  Designed and optimised MongoDB schemas and queries integrated
                  with ReactJS frontend modules while contributing across the
                  SDLC from requirement analysis and testing to peer code
                  reviews and Git-based CI/CD deployments.
                </li>
                <li className="list-none pt-2 -ml-4">
                  <span className="font-bold">Key Skills:</span> Java, Spring
                  Boot, MongoDB, ReactJS, REST APIs, Git, CI/CD
                </li>
              </ul>
            }
          />

          <Details
            position="Freelance Software Engineer (End-to-End Delivery)"
            company="MyMediVault (Multi-Tenant Hospital Records Platform)"
            companyLink="https://mymedivault.in/"
            time="Jan 2026 – Apr 2026"
            address="Remote"
            work={
              <ul className="list-disc ml-4 space-y-1">
                <li>
                  Built and deployed a live multi-tenant hospital records
                  platform for a real clinical client that simplifies insurance
                  claims by organising patient folders and exporting a single
                  compressed PDF under 10 MB.
                </li>
                <li>
                  Engineered across a Node.js/Express API, React/TypeScript
                  admin console (20 pages, 24 routes), Kotlin Android app (MVVM,
                  Google ML Kit Document Scanner, Room offline cache) and
                  Python/FastAPI PDF compression sidecar on MongoDB, Redis and
                  DigitalOcean storage with 2-step Auth Code, RSA biometric
                  auth, JWT refresh-token rotation and 40+ audit-log actions.
                </li>
              </ul>
            }
          />
        </ul>
      </div>
    </div>
  );
};

export default Internship;

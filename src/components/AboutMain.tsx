"use client";

import { useRef } from "react";
import AppLink from "./AppLink";
import { useScrollReveal } from "@/lib/useScrollReveal";
import styles from "./About.module.css";

export default function AboutMain() {
  const mainRef = useRef<HTMLElement>(null);
  useScrollReveal(mainRef);

  return (
    <main ref={mainRef} className={styles.main}>
      <div className={styles.head}>
        <span className={styles.headLead}>About</span>
        <span className={styles.headSub}>02 / Index</span>
      </div>

      <h1 data-reveal="1" className={styles.title}>
        Systems, security, applied AI
      </h1>
      <p data-reveal="1" className={styles.lede}>
        Computer Science engineer specializing in full-stack platforms, AI-driven security systems, and distributed
        architecture. Proven ability to build production-grade solutions, from kernel-level eBPF telemetry to
        multi-agent LLM frameworks and secure automotive network defenses.
      </p>

      <div className={styles.grid}>
        <div data-reveal="1" className={styles.card}>
          <span className={styles.eyebrow}>Education</span>
          <h3 className={styles.cardTitle}>PES University, Bengaluru</h3>
          <p className={styles.cardBody}>
            B.Tech in Computer Science and Engineering — CGPA 8.68/10.0. Expected graduation 2027.
          </p>
          <p className={styles.cardFine}>
            Coursework: Software Engineering, Operating Systems, Algorithms, Artificial Intelligence, System Design,
            Object-Oriented Programming.
          </p>
        </div>
        <div data-reveal="1" className={styles.card}>
          <span className={styles.eyebrow}>Experience — May 2025 to Jul 2025</span>
          <h3 className={styles.cardTitle}>
            Research Intern — Centre for Computer Networks and Cyber Security (CCNCS)
          </h3>
          <p className={styles.cardBody}>
            Hybrid detection framework for data-poisoning attacks in financial language models, 95%+ accuracy.
            FinBERT inference pipeline unifying multiple independent analysis stages. Findings presented at IEEE
            GCON 2026.
          </p>
        </div>
        <div data-reveal="1" className={styles.card}>
          <span className={styles.eyebrow}>Leadership &amp; awards</span>
          <p className={styles.cardBody}>
            Head of Club, Kannada Koota Cultural Society (2025–2026) — directed logistics and cross-team
            coordination for an institutional event serving 2,000+ attendees.
          </p>
          <p className={styles.cardBody}>
            CNR Rao Scholarship — awarded to the top 25% of students for outstanding academic performance.
          </p>
          <p className={styles.cardFine}>
            Certifications: Explore Generative AI with the Vertex AI Gemini API; Prompt Engineering in Vertex AI
            (Google).
          </p>
        </div>
      </div>

      <div className={styles.skillsGrid}>
        <div data-reveal="1" className={styles.skillCard}>
          <span className={styles.eyebrow}>Languages</span>
          <p className={styles.skillBody}>Java, Python, C, TypeScript, Go</p>
        </div>
        <div data-reveal="1" className={styles.skillCard}>
          <span className={styles.eyebrow}>Systems &amp; web</span>
          <p className={styles.skillBody}>Next.js, Express.js, Linux/UNIX, eBPF, Docker, Apache Kafka, Spark</p>
        </div>
        <div data-reveal="1" className={styles.skillCard}>
          <span className={styles.eyebrow}>Data &amp; ML</span>
          <p className={styles.skillBody}>PostgreSQL, Prisma, PyTorch, Scikit-learn, Hugging Face, FAISS, LangChain</p>
        </div>
      </div>

      <div className={styles.ctaRow}>
        <AppLink href="/" work data-cursor="cta" data-magnetic="1" className={styles.ctaPrimary}>
          Selected work
        </AppLink>
        <AppLink href="/contact" data-cursor="cta" data-magnetic="1" className={styles.ctaSecondary}>
          Contact
        </AppLink>
      </div>
    </main>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import styles from "./WorkSection.module.css";

type Project = {
  index: string;
  title: string;
  titleSize: "lg" | "md";
  tags: string[];
  aspect: string;
  indent: boolean;
  visualCaption: string;
  details: string[];
};

const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Rental-Escrow Platform",
    titleSize: "lg",
    tags: ["Next.js", "TypeScript", "Express.js", "Prisma", "PostgreSQL", "Supabase", "Razorpay", "Gemini Vision"],
    aspect: "21 / 9",
    indent: false,
    visualCaption: "Platform preview",
    details: [
      "Built a full-stack physical-asset rental platform handling item management and end-to-end rental workflows.",
      "Engineered a state-machine-driven rental lifecycle (REQUESTED → ACCEPTED → PAYMENT HELD) to enforce controlled transaction logic and prevent invalid state transitions.",
      "Integrated Razorpay Checkout with backend order creation and signature verification, ensuring payments are cryptographically validated before state advances.",
      "Designed an AI-assisted inspection workflow using Gemini 2.5 Flash Vision and Supabase Storage to analyze asset condition, laying groundwork for automated pre/post-rental comparisons.",
    ],
  },
  {
    index: "02",
    title: "ACSP-RAVEN — Secure Automotive Network Defense",
    titleSize: "md",
    tags: ["Python", "Pandas", "Scikit-learn", "OMNeT++", "Veins", "SUMO"],
    aspect: "16 / 7",
    indent: true,
    visualCaption: "Simulation capture",
    details: [
      "Designed an end-to-end intrusion detection architecture for connected autonomous vehicles using the VeReMi NextGen benchmark, incorporating asynchronous federated learning and post-quantum cryptography.",
      "Built feature engineering and data validation pipelines to extract mobility and temporal features for attack classification, achieving 84% accuracy on real-time cyberattack detection across multi-node simulation networks.",
    ],
  },
  {
    index: "03",
    title: "ReguGuard AI Compliance Framework",
    titleSize: "md",
    tags: ["Python", "LangChain", "FAISS Vector Store", "Multi-Agent Systems"],
    aspect: "16 / 7",
    indent: true,
    visualCaption: "Pipeline diagram",
    details: [
      "Developed an automated compliance framework utilizing an agentic retrieval-augmented generation (RAG) architecture.",
      "Constructed a self-evaluating multi-agent pipeline with a programmatic verification loop to analyze technical designs against EU AI Act provisions, utilizing vector databases for high-fidelity retrieval.",
    ],
  },
  {
    index: "04",
    title: "Data-Poisoning Detection for Financial NLP",
    titleSize: "md",
    tags: ["Research — CCNCS", "FinBERT", "XGBoost", "TF-IDF", "May – Jul 2025"],
    aspect: "16 / 7",
    indent: true,
    visualCaption: "Results plot",
    details: [
      "Architected a hybrid detection framework combining TF-IDF analysis, semantic outlier detection, market-consistency validation, and XGBoost classification to identify data-poisoning attacks in financial language models, achieving 95%+ accuracy.",
      "Engineered a FinBERT-based detection pipeline integrating multiple independent analysis stages into a unified inference system.",
      "Presented findings at IEEE GCON 2026, communicating hybrid AI techniques for securing financial NLP systems against adversarial attacks to a technical audience.",
    ],
  },
];

function ProjectVisual({ aspect, caption }: { aspect: string; caption: string }) {
  return (
    <div className={styles.visualFull} style={{ "--aspect": aspect } as CSSProperties}>
      <span className={styles.visualCaption}>{caption}</span>
    </div>
  );
}

export default function WorkSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="work" className={styles.section}>
      <div className={styles.sectionHead}>
        <span className={styles.sectionHeadLead}>Selected work</span>
        <span className={styles.sectionHeadSub}>04 projects — click to expand</span>
      </div>

      {PROJECTS.map((project, i) => {
        const n = i + 1;
        const open = openIndex === n;
        const panelId = `project-detail-${n}`;
        return (
          <article key={project.index} data-reveal="1" className={styles.article}>
            <button
              type="button"
              onClick={() => setOpenIndex((cur) => (cur === n ? 0 : n))}
              aria-expanded={open}
              aria-controls={panelId}
              data-cursor="open"
              data-magnetic="1"
              className={styles.header}
            >
              <span className={styles.index}>{project.index}</span>
              <div className={styles.titleCol}>
                <h2 className={project.titleSize === "lg" ? styles.titleLg : styles.titleMd}>{project.title}</h2>
                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>

            {project.indent ? (
              <div className={styles.visualIndentGrid}>
                <span />
                <ProjectVisual aspect={project.aspect} caption={project.visualCaption} />
              </div>
            ) : (
              <ProjectVisual aspect={project.aspect} caption={project.visualCaption} />
            )}

            {open && (
              <div id={panelId} className={styles.detailGrid}>
                <span className={styles.detailLabel}>Detail</span>
                <ul className={styles.detailList}>
                  {project.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}

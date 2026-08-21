import AppLink from "./AppLink";
import PortraitField from "./PortraitField";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <PortraitField />
      <div className={styles.overlay} />

      <div className={`${styles.row} ${styles.meta}`}>
        <span>PES University — Class of 2027</span>
        <span>01 / Index</span>
      </div>

      <div className={`${styles.row} ${styles.content}`}>
        <h1 data-reveal="1" className={styles.title}>
          H Achyuth
        </h1>
        <p data-reveal="1" className={styles.lede}>
          Computer Science engineer specializing in full-stack platforms, AI-driven security systems, and
          distributed architecture. Proven ability to build production-grade solutions, from kernel-level eBPF
          telemetry to multi-agent LLM frameworks and secure automotive network defenses.
        </p>
        <div data-reveal="1" className={styles.ctaRow}>
          <AppLink href="/" work data-cursor="cta" data-magnetic="1" className={styles.ctaPrimary}>
            Selected work <span style={{ opacity: 0.5 }}>04</span>
          </AppLink>
          <AppLink href="/about" data-cursor="cta" data-magnetic="1" className={styles.ctaSecondary}>
            About
          </AppLink>
        </div>
      </div>

      <div className={`${styles.row} ${styles.stats}`}>
        <div className={styles.statCol}>
          <span className={styles.statLead}>Bengaluru</span>
          <span>Karnataka, India</span>
        </div>
        <div className={styles.statCol}>
          <span className={styles.statLead}>Full-stack platforms</span>
          <span>AI-driven security</span>
          <span>Distributed architecture</span>
        </div>
        <div className={styles.statCol}>
          <span className={styles.statLead}>Research intern</span>
          <span>CCNCS — 2025</span>
        </div>
        <div className={`${styles.statCol} ${styles.statColEnd}`}>
          <span className={styles.statLead}>Scroll</span>
          <span>Work — 04</span>
        </div>
      </div>
    </section>
  );
}

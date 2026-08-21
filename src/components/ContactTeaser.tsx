import styles from "./ContactTeaser.module.css";

export default function ContactTeaser() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <span className={styles.label}>Contact</span>
        <a
          href="mailto:achyuthhalli@gmail.com"
          data-cursor="cta"
          data-magnetic="1"
          data-reveal="1"
          className={styles.email}
        >
          achyuthhalli@gmail.com
        </a>
        <div className={styles.meta}>
          <a href="tel:+917619248486" data-cursor="link" className={styles.phone}>
            +91 7619248486
          </a>
          <span>LinkedIn — on request</span>
          <span>GitHub — on request</span>
          <span className={styles.metaEnd}>Class of 2027</span>
        </div>
      </div>
    </section>
  );
}

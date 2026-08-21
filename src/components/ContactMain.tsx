"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/lib/useScrollReveal";
import styles from "./Contact.module.css";

export default function ContactMain() {
  const mainRef = useRef<HTMLElement>(null);
  useScrollReveal(mainRef);

  return (
    <main ref={mainRef} className={styles.main}>
      <div className={styles.head}>
        <span className={styles.headLead}>Contact</span>
        <span className={styles.headSub}>03 / Index</span>
      </div>

      <div className={styles.body}>
        <h1 data-reveal="1" className={styles.title}>
          Open to work
        </h1>
        <a href="mailto:achyuthhalli@gmail.com" data-cursor="cta" data-magnetic="1" data-reveal="1" className={styles.email}>
          achyuthhalli@gmail.com
        </a>
        <a href="tel:+917619248486" data-cursor="link" data-reveal="1" className={styles.phone}>
          +91 7619248486
        </a>
      </div>

      <div className={styles.meta}>
        <span>Bengaluru, Karnataka</span>
        <span>LinkedIn — on request</span>
        <span>GitHub — on request</span>
        <span className={styles.metaEnd}>Class of 2027</span>
      </div>
    </main>
  );
}

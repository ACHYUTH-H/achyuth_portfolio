"use client";

import AppLink from "./AppLink";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <AppLink href="/" data-cursor="link" data-magnetic="1" className={styles.logo}>
        H Achyuth
      </AppLink>
      <div className={styles.links}>
        <AppLink href="/" work data-cursor="link" data-magnetic="1" className={styles.link}>
          Work
        </AppLink>
        <AppLink href="/about" data-cursor="link" data-magnetic="1" className={styles.link}>
          About
        </AppLink>
        <AppLink href="/contact" data-cursor="link" data-magnetic="1" className={styles.link}>
          Contact
        </AppLink>
      </div>
      <div className={styles.tz}>Bengaluru — IST</div>
    </nav>
  );
}

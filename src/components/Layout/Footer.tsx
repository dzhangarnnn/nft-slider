import React from 'react';
import { Logo } from '@/components/ui';
import styles from './Footer.module.scss';
import Link from 'next/link';

const FOOTER_LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Term & Conditions', href: '#' },
  { label: 'About Us', href: '#' },
  { label: 'Contact', href: '#' },
]

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <Link href="/" className={styles.logo}>
            <Logo />
            <span className={styles.logoText}>DiveSea</span>
          </Link>

          <nav className={styles.nav}>
            {FOOTER_LINKS.map((link) => (
              <a key={link.label} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottom}>
          <div className={styles.copyright}>© 2023 <span>DiveSea All Rights Reserved.</span></div>
        </div>
      </div>
    </footer>
  )
}

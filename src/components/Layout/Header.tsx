'use client';

import { useEffect, useState } from 'react';
import styles from './Header.module.scss';
import Link from 'next/link';
import { Logo } from '../ui';

const NAV_ITEMS = ['DISCOVER', 'CREATORS', 'SELL', 'STATS']

export const Header: React.FC = () => { 
	const [isScrolled, setIsScrolled] = useState(false)
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll)
	}, [])
	
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

	return (
		<header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
			<div className={styles.container}>
	      <Link href="/" className={styles.logo}>
          <Logo />
          <span className={styles.logoText}>DiveSea</span>
				</Link>
				
				<nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''} ${isMenuOpen ? styles.menuOpen : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item} href="#" className={styles.navLink}>
              {item}
            </a>
          ))}
        </nav>

        <button
          className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
			</div>
		</header>
	)
}
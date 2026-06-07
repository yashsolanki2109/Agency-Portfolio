"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sun, Moon, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      const savedTheme = localStorage.getItem('theme') as 'dark' | 'light';
      if (savedTheme) {
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`${styles.navbar} glass`}>
      <div className={`${styles.container} container`}>
        <div className={styles.logo}>
          <Link href="/" onClick={closeMenu}>R&P<span> Agency</span></Link>
        </div>
        
        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
          <li><Link href="#hero" onClick={closeMenu}>Home</Link></li>
          <li><Link href="#services" onClick={closeMenu}>Services</Link></li>
          <li><Link href="#portfolio" onClick={closeMenu}>Success Stories</Link></li>
          <li><Link href="#process" onClick={closeMenu}>Process</Link></li>
          <li><Link href="#testimonials" onClick={closeMenu}>Testimonials</Link></li>
          <li><Link href="#contact" onClick={closeMenu}>Contact</Link></li>
          <li className={styles.mobileOnly}><Link href="#contact" className="btn-primary" onClick={closeMenu}>Get Free Audit</Link></li>
        </ul>

        <div className={styles.cta}>
          <button 
            onClick={toggleTheme} 
            className={styles.themeToggle}
            aria-label="Toggle Theme"
            style={{ visibility: mounted ? 'visible' : 'hidden' }}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className={styles.desktopOnly}>
            <Link href="#contact" className="btn-primary">Get Free Audit</Link>
          </div>
          <button 
            className={styles.menuToggle} 
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

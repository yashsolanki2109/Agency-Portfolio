import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.content}>
          <div className={styles.brand}>
            <div className={styles.logo}>R&P<span> Agency</span></div>
            <p className={styles.tagline}>Future-proofing businesses with Custom AI Integration and Scalable App Development.</p>
          </div>
          <div className={styles.links}>
            <nav className={styles.linkGroup} aria-label="Footer Navigation">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Success Stories</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} R&P Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Using a microtask to avoid synchronous setState warning in some lint configurations
    Promise.resolve().then(() => setMounted(true));
    
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrollY(currentScroll);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }
    
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  const scrollFactor = Math.min(scrollY / 500, 1);

  return (
    <section id="hero" className={styles.hero}>
      <div className={`${styles.container} container`}>
        <div className={styles.content}>
          <h1 className={`${styles.title} animate-fade-in`}>
            Transform Your Business with <span>Custom AI & Next-Gen Apps</span>
          </h1>
          <p className={`${styles.description} animate-fade-in`} style={{ animationDelay: '0.1s' }}>
            R&P Agency specializes in AI Integration, Custom App Development, and High-Performance Web Solutions. 
            We turn complex technology into your biggest competitive advantage.
          </p>
          <div className={`${styles.actions} animate-fade-in`} style={{ animationDelay: '0.2s' }}>
            <Link href="#contact" className="btn-primary" aria-label="Book a strategy call">Book a Strategy Call</Link>
            <Link href="#portfolio" className={styles.secondaryBtn} aria-label="View our success stories">View Success Stories</Link>
          </div>
        </div>

        <div className={styles.visual}>
          {mounted ? (
            <div className={styles.perspectiveContainer}>
              <div 
                className={styles.visualGroup}
                style={{ 
                  transform: `rotateY(${-5 + scrollFactor * 25}deg) rotateX(${scrollFactor * 10}deg) translateY(${scrollFactor * 100}px) scale(${1 - scrollFactor * 0.2})`
                }}
              >
                <div className={styles.mainShape3D}>
                  <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="50" y="50" width="300" height="300" rx="40" fill="url(#grad1)" fillOpacity="0.1" stroke="url(#grad1)" strokeWidth="2" />
                    <rect x="100" y="100" width="200" height="200" rx="30" fill="url(#grad2)" fillOpacity="0.2" stroke="url(#grad2)" strokeWidth="2" />
                    <circle cx="200" cy="200" r="60" fill="url(#grad3)" fillOpacity="0.3" stroke="url(#grad3)" strokeWidth="2" />
                    <defs>
                      <linearGradient id="grad1" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#3b82f6" />
                        <stop offset="1" stopColor="#8b5cf6" />
                      </linearGradient>
                      <linearGradient id="grad2" x1="400" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#8b5cf6" />
                        <stop offset="1" stopColor="#ec4899" />
                      </linearGradient>
                      <linearGradient id="grad3" x1="200" y1="0" x2="200" y2="400" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#3b82f6" />
                        <stop offset="1" stopColor="#22d3ee" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                
                <div className={styles.floatingCard3D1}>
                  <div className={styles.dot}></div>
                  <div className={styles.line}></div>
                  <div className={styles.lineShort}></div>
                </div>
                
                <div className={styles.floatingCard3D2}>
                  <div className={styles.circle}></div>
                  <div className={styles.line}></div>
                </div>

                <div className={styles.cube}>
                  <div className={styles.cubeFace}></div>
                  <div className={styles.cubeFace}></div>
                  <div className={styles.cubeFace}></div>
                  <div className={styles.cubeFace}></div>
                  <div className={styles.cubeFace}></div>
                  <div className={styles.cubeFace}></div>
                </div>
              </div>
              
              <div className={styles.blob}></div>
              <div className={styles.glow}></div>
            </div>
          ) : (
            <div className={styles.visualPlaceholder}></div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;

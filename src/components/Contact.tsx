"use client";

import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <h2 className={styles.title}>Let's Build <span>Together</span></h2>
            <p className={styles.description}>
              Ready to automate your operations or build your next big app? Schedule your free AI audit or tell us about your project below.
            </p>
            <div className={styles.contactDetails}>
              <div className={styles.detail}>
                <div className={styles.iconBox}><Mail size={20} /></div>
                <div>
                  <strong>Email</strong>
                  <p>hello@rp-agency.com</p>
                </div>
              </div>
              <div className={styles.detail}>
                <div className={styles.iconBox}><MapPin size={20} /></div>
                <div>
                  <strong>Location</strong>
                  <p>Digital World</p>
                </div>
              </div>
            </div>
          </div>
          <div className={`${styles.formWrapper} glass`}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name" 
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com" 
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  rows={5} 
                  required 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="btn-primary" 
                disabled={status === 'loading'}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                {status === 'loading' ? 'Sending...' : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
              {status === 'success' && <p className={styles.success}>Message sent successfully!</p>}
              {status === 'error' && <p className={styles.error}>Something went wrong. Please try again.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

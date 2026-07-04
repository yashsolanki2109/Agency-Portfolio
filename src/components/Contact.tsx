"use client";

import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
// @ts-ignore
import CountryList from 'country-list-with-dial-code-and-flag';
import styles from './Contact.module.css';

const countriesList = CountryList.getAll();

// Sort countries so that common codes (like India and US) appear first, then alphabetically
const sortedCountries = [...countriesList].sort((a: any, b: any) => {
  // Put India (+91) first
  if (a.dial_code === '+91' && b.dial_code !== '+91') return -1;
  if (b.dial_code === '+91' && a.dial_code !== '+91') return 1;
  // Put US (+1) second
  if (a.dial_code === '+1' && a.code === 'US' && b.dial_code !== '+1') return -1;
  if (b.dial_code === '+1' && b.code === 'US' && a.dial_code !== '+1') return 1;
  
  return a.name.localeCompare(b.name);
});

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', whatsapp: '', message: '' });
  const [countryCode, setCountryCode] = useState('+91');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const cleanPhone = formData.whatsapp.trim().replace(/\D/g, '');
    const fullWhatsapp = cleanPhone ? `${countryCode} ${cleanPhone}` : '';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          whatsapp: fullWhatsapp,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', whatsapp: '', message: '' });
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
                  <p>yashsolanki0921@gmail.com</p>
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
                <label htmlFor="whatsapp">WhatsApp Number</label>
                <div className={styles.phoneInputWrapper}>
                  <select 
                    id="countryCode" 
                    value={countryCode} 
                    onChange={(e) => setCountryCode(e.target.value)}
                    className={styles.countrySelect}
                    aria-label="Country Code"
                  >
                    {sortedCountries.map((c: any, index: number) => (
                      <option key={index} value={c.dial_code}>
                        {c.flag} {c.dial_code} ({c.code})
                      </option>
                    ))}
                  </select>
                  <input 
                    type="tel" 
                    id="whatsapp" 
                    required 
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="12345 67890" 
                    className={styles.phoneInput}
                  />
                </div>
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

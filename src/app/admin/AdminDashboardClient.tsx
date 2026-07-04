"use client";

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Search, Calendar, User, Mail, MessageSquare, Phone, ExternalLink, X, ShieldAlert } from 'lucide-react';
import styles from './page.module.css';

interface Submission {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  message: string;
  createdAt: string;
}

interface AdminDashboardClientProps {
  initialSubmissions: Submission[];
}

export default function AdminDashboardClient({ initialSubmissions }: AdminDashboardClientProps) {
  const [submissions, setSubmissions] = useState<Submission[]>(initialSubmissions);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLead, setSelectedLead] = useState<Submission | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

  // Search Filter
  const filteredSubmissions = useMemo(() => {
    return submissions.filter(sub => {
      const term = searchTerm.toLowerCase();
      return (
        sub.name.toLowerCase().includes(term) ||
        sub.email.toLowerCase().includes(term) ||
        sub.whatsapp.toLowerCase().includes(term) ||
        sub.message.toLowerCase().includes(term)
      );
    });
  }, [submissions, searchTerm]);

  // Statistics calculations
  const stats = useMemo(() => {
    const total = submissions.length;
    
    // Submissions in last 24 hours
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);
    const recent = submissions.filter(sub => new Date(sub.createdAt) >= oneDayAgo).length;

    // Submissions with valid whatsapp field
    const hasWhatsapp = submissions.filter(sub => sub.whatsapp && sub.whatsapp.replace(/\D/g, '').length > 0).length;

    return { total, recent, hasWhatsapp };
  }, [submissions]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST' });
      if (res.ok) {
        router.push('/admin/login');
        router.refresh();
      }
    } catch (err) {
      console.error('Failed to log out:', err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const getCleanWhatsappLink = (whatsapp: string) => {
    const cleanNumber = whatsapp.replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={styles.adminWrapper}>
      {/* Header */}
      <header className={`${styles.header} glass`}>
        <div className={styles.headerContainer}>
          <div className={styles.brand}>
            <h1>R&P<span> Admin Portal</span></h1>
            <p>Managing Client Submissions</p>
          </div>
          <button 
            onClick={handleLogout} 
            className={styles.logoutBtn}
            disabled={isLoggingOut}
          >
            {isLoggingOut ? 'Logging out...' : <><LogOut size={18} /> Logout</>}
          </button>
        </div>
      </header>

      <main className={styles.mainContainer}>
        {/* Stats Grid */}
        <section className={styles.statsGrid}>
          <div className={`${styles.statCard} glass`}>
            <h3>Total Submissions</h3>
            <p className={styles.statNumber}>{stats.total}</p>
          </div>
          <div className={`${styles.statCard} glass`}>
            <h3>Recent (Last 24h)</h3>
            <p className={styles.statNumber} style={{ color: 'var(--accent)' }}>{stats.recent}</p>
          </div>
          <div className={`${styles.statCard} glass`}>
            <h3>WhatsApp Leads</h3>
            <p className={styles.statNumber} style={{ color: '#10b981' }}>{stats.hasWhatsapp}</p>
          </div>
        </section>

        {/* Filter and Search */}
        <section className={styles.searchSection}>
          <div className={`${styles.searchBar} glass`}>
            <Search size={20} className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search leads by name, email, phone, message content..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </section>

        {/* Leads List */}
        <section className={styles.tableSection}>
          {filteredSubmissions.length === 0 ? (
            <div className={`${styles.noLeads} glass`}>
              <ShieldAlert size={48} className={styles.noLeadsIcon} />
              <h4>No matching leads found</h4>
              <p>Try refining your search terms or verify database submissions.</p>
            </div>
          ) : (
            <div className={`${styles.tableWrapper} glass`}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Lead Info</th>
                    <th>WhatsApp Link</th>
                    <th>Message Excerpt</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubmissions.map((sub) => (
                    <tr key={sub.id} className={styles.tableRow}>
                      <td className={styles.dateCol}>
                        <div className={styles.iconCell}>
                          <Calendar size={14} />
                          <span>{formatDate(sub.createdAt)}</span>
                        </div>
                      </td>
                      <td className={styles.infoCol}>
                        <div className={styles.leadInfo}>
                          <div className={styles.leadName}>
                            <User size={14} /> <strong>{sub.name}</strong>
                          </div>
                          <div className={styles.leadEmail}>
                            <Mail size={14} /> <a href={`mailto:${sub.email}`}>{sub.email}</a>
                          </div>
                        </div>
                      </td>
                      <td className={styles.phoneCol}>
                        {sub.whatsapp ? (
                          <a 
                            href={getCleanWhatsappLink(sub.whatsapp)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={styles.whatsappBadge}
                          >
                            <Phone size={14} />
                            <span>{sub.whatsapp}</span>
                            <ExternalLink size={12} />
                          </a>
                        ) : (
                          <span className={styles.emptyVal}>None</span>
                        )}
                      </td>
                      <td className={styles.msgCol}>
                        <p className={styles.excerpt}>{sub.message}</p>
                      </td>
                      <td>
                        <button 
                          onClick={() => setSelectedLead(sub)} 
                          className={styles.viewBtn}
                        >
                          View Full
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Message Modal Overlay */}
      {selectedLead && (
        <div className={styles.modalOverlay} onClick={() => setSelectedLead(null)}>
          <div className={`${styles.modalCard} glass`} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Lead Details</h2>
              <button onClick={() => setSelectedLead(null)} aria-label="Close modal"><X size={20} /></button>
            </div>
            
            <div className={styles.modalContent}>
              <div className={styles.modalMetaGrid}>
                <div className={styles.modalMetaItem}>
                  <strong>Name</strong>
                  <p>{selectedLead.name}</p>
                </div>
                <div className={styles.modalMetaItem}>
                  <strong>Email</strong>
                  <p><a href={`mailto:${selectedLead.email}`}>{selectedLead.email}</a></p>
                </div>
                <div className={styles.modalMetaItem}>
                  <strong>WhatsApp Phone</strong>
                  <p>
                    {selectedLead.whatsapp ? (
                      <a 
                        href={getCleanWhatsappLink(selectedLead.whatsapp)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.whatsappBadge}
                        style={{ display: 'inline-flex', marginTop: '0.25rem' }}
                      >
                        <Phone size={14} />
                        <span>{selectedLead.whatsapp}</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      'N/A'
                    )}
                  </p>
                </div>
                <div className={styles.modalMetaItem}>
                  <strong>Received On</strong>
                  <p>{formatDate(selectedLead.createdAt)}</p>
                </div>
              </div>

              <div className={styles.modalMessageArea}>
                <strong>Full Message</strong>
                <div className={styles.messageBox}>
                  {selectedLead.message}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

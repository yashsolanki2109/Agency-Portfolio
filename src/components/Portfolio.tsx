import React from 'react';
import { ExternalLink, Code, Layout, Globe } from 'lucide-react';
import styles from './Portfolio.module.css';

const projects = [
  {
    title: 'Enterprise AI Integration',
    description: 'Integrated custom LLM solution for a legal firm, automating 65% of document research and categorization.',
    tags: ['AI Integration', 'Python', 'OpenAI'],
    link: '#',
    github: '#',
    icon: <Code size={24} />,
  },
  {
    title: 'Predictive Analytics SaaS',
    description: 'Built a full-scale web application that uses AI to forecast retail inventory needs with 92% accuracy.',
    tags: ['AI Dev', 'Next.js', 'TensorFlow'],
    link: '#',
    github: '#',
    icon: <Globe size={24} />,
  },
  {
    title: 'Cross-Platform Fintech App',
    description: 'Developed a secure, high-performance mobile application for personal wealth management and AI-driven insights.',
    tags: ['App Dev', 'React Native', 'Node.js'],
    link: '#',
    github: '#',
    icon: <Layout size={24} />,
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Success <span>Stories</span></h2>
          <p className={styles.sectionSubtitle}>See how we've helped businesses transform their operations with custom technology.</p>
        </div>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={`${styles.card} glass`}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>{project.icon}</div>
                <div className={styles.links}>
                  <a href={project.github} aria-label="Github"><Code size={20} /></a>
                  <a href={project.link} aria-label="External Link"><ExternalLink size={20} /></a>
                </div>
              </div>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDescription}>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

import React from 'react';
import { Search, PenTool, Code, Rocket } from 'lucide-react';
import styles from './Process.module.css';

const steps = [
  {
    title: 'Discovery & Strategy',
    description: 'We dive deep into your business processes to identify the highest-impact opportunities for AI and automation.',
    icon: <Search size={24} />,
  },
  {
    title: 'Architecture & Design',
    description: 'Our experts design a scalable technical architecture and intuitive UI/UX optimized for your specific goals.',
    icon: <PenTool size={24} />,
  },
  {
    title: 'Agile Development',
    description: 'We build your solution using modern tech stacks and AI coding assistants for rapid, high-quality delivery.',
    icon: <Code size={24} />,
  },
  {
    title: 'Launch & Optimization',
    description: 'Beyond deployment, we monitor performance and iterate to ensure your solution scales with your business.',
    icon: <Rocket size={24} />,
  },
];

const Process = () => {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Our <span>Process</span></h2>
          <p className={styles.sectionSubtitle}>How we take your idea from concept to reality.</p>
        </div>
        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.iconContainer}>
                <div className={styles.iconWrapper}>{step.icon}</div>
                {index < steps.length - 1 && <div className={styles.line}></div>}
              </div>
              <div className={styles.content}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;

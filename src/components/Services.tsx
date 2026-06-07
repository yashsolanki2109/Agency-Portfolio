import React from 'react';
import { Cpu, Globe, Smartphone, Zap } from 'lucide-react';
import styles from './Services.module.css';

const services = [
  {
    title: 'AI Integration',
    description: 'We seamlessly integrate LLMs and automation into your existing workflows, reducing manual tasks and boosting team efficiency.',
    icon: <Cpu size={40} className={styles.icon} />,
  },
  {
    title: 'Custom AI Development',
    description: 'From custom chatbots to predictive analytics, we build bespoke AI solutions tailored to your unique business needs.',
    icon: <Zap size={40} className={styles.icon} />,
  },
  {
    title: 'Web Development',
    description: 'High-performance, SEO-optimized web applications built with Next.js and React for maximum speed and conversion.',
    icon: <Globe size={40} className={styles.icon} />,
  },
  {
    title: 'App Development',
    description: 'Scalable mobile and desktop applications designed for superior user experience and business growth.',
    icon: <Smartphone size={40} className={styles.icon} />,
  },
];

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Expert <span>Services</span></h2>
          <p className={styles.sectionSubtitle}>Tailored digital solutions designed to solve your unique business challenges.</p>
        </div>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={`${styles.card} glass`}>
              <div className={styles.iconWrapper}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

import React from 'react';
import { Cpu, Globe, Smartphone, Zap, Palette, Layers, Sparkles, TrendingUp } from 'lucide-react';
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
  {
    title: 'Graphics Designing',
    description: 'Stunning visual designs, marketing materials, and digital assets that capture attention and communicate your message.',
    icon: <Palette size={40} className={styles.icon} />,
  },
  {
    title: 'UI/UX Design',
    description: 'User-centric wireframes, prototypes, and interface designs optimized for usability, engagement, and conversion rates.',
    icon: <Layers size={40} className={styles.icon} />,
  },
  {
    title: 'Branding & Identity',
    description: 'Cohesive brand strategies, logo design, color schemes, and visual guidelines that define your unique business identity.',
    icon: <Sparkles size={40} className={styles.icon} />,
  },
  {
    title: 'Digital Marketing & SEO',
    description: 'Targeted campaigns, search engine optimization, and data-driven marketing strategies to scale your organic growth.',
    icon: <TrendingUp size={40} className={styles.icon} />,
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

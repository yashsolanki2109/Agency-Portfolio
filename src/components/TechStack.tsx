import React from 'react';
import styles from './TechStack.module.css';

const techs = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 
  'GraphQL', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion',
  'AWS', 'Docker', 'Vercel', 'Firebase'
];

const TechStack = () => {
  return (
    <div className={styles.techStack}>
      <div className="container">
        <p className={styles.label}>Expertise in modern technologies:</p>
        <div className={styles.grid}>
          {techs.map((tech, index) => (
            <span key={index} className={styles.techItem}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;

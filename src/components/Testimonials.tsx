import React from 'react';
import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    text: "R&P Agency didn't just build an app; they built a scalable AI-driven platform that reduced our operational overhead by 40% in just three months. Their strategic approach to AI integration is unmatched.",
    author: "Alex Rivera",
    position: "Founder of ScaleUp",
  },
  {
    text: "The team's expertise in both Web and Mobile development allowed us to launch our fintech solution ahead of schedule. Their attention to detail in UI/UX and backend security was impressive.",
    author: "Sarah Chen",
    position: "Product Manager at Innovate Solutions",
  },
  {
    text: "Fast, professional, and highly technical. They optimized our legacy systems with custom AI agents that improved our customer response time by 70%. Highly recommend for any serious enterprise.",
    author: "Marcus Thorne",
    position: "CEO of Global Retail Group",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>What Our <span>Clients Say</span></h2>
        </div>
        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className={`${styles.card} glass`}>
              <Quote className={styles.quoteIcon} size={30} />
              <p className={styles.text}>{testimonial.text}</p>
              <div className={styles.footer}>
                <h4 className={styles.author}>{testimonial.author}</h4>
                <p className={styles.position}>{testimonial.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

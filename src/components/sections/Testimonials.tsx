import { motion } from 'framer-motion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './Testimonials.module.css';

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location?: string;
  rating: number;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <SectionHeading 
          title="What Our Clients Say" 
          subtitle="Don't just take our word for it — hear from the people who trust us with their beauty"
        />

        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.8, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: index * 0.2 
              }}
            >
              <div className={styles.stars}>
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className={styles.star}>★</span>
                ))}
              </div>
              
              <p className={styles.quote}>"{testimonial.quote}"</p>
              
              <div className={styles.author}>
                <p className={styles.name}>{testimonial.name}</p>
                {testimonial.location && (
                  <p className={styles.location}>{testimonial.location}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

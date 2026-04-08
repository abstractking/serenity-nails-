import { motion } from 'framer-motion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './About.module.css';

interface AboutProps {
  title: string;
  content: string[];
  values: string[];
}

export const About: React.FC<AboutProps> = ({ title, content, values }) => {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <motion.div
            className={styles.imageWrapper}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.0, ease: [0.22, 0.61, 0.36, 1], delay: 0 }}
          >
            <div className={styles.imageContainer}>
              <img
                src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80"
                alt="Luxurious spa environment"
                className={styles.image}
              />
              <div className={styles.imageOverlay}></div>
            </div>
          </motion.div>

          <motion.div
            className={styles.content}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.0, ease: [0.22, 0.61, 0.36, 1], delay: 0.3 }}
          >
            <SectionHeading title={title} alignment="left" />

            <div className={styles.text}>
              {content.map((paragraph, index) => (
                <p key={index} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className={styles.values}>
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className={styles.valueItem}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.22, 0.61, 0.36, 1],
                    delay: 0.6 + (index * 0.15) 
                  }}
                >
                  <span className={styles.checkmark}>✓</span>
                  <span className={styles.valueText}>{value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

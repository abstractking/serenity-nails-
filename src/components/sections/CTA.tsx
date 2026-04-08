import { motion } from 'framer-motion';
import { Button } from '../shared/Button';
import styles from './CTA.module.css';

interface CTAProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaHref: string;
}

export const CTA: React.FC<CTAProps> = ({ headline, subheadline, ctaText, ctaHref }) => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ 
            duration: 1.2, 
            ease: [0.22, 0.61, 0.36, 1] 
          }}
        >
          <h2 className={styles.headline}>{headline}</h2>
          <p className={styles.subheadline}>{subheadline}</p>
          <Button href={ctaHref} variant="primary" size="lg">
            {ctaText}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

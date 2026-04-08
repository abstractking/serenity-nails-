import { motion } from 'framer-motion';
import { Button } from '../shared/Button';
import styles from './Hero.module.css';

interface HeroProps {
  headline: string;
  subheadline: string;
  primaryCTA: { text: string; href: string };
  secondaryCTA: { text: string; href: string };
}

export const Hero: React.FC<HeroProps> = ({
  headline,
  subheadline,
  primaryCTA,
  secondaryCTA
}) => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 0.61, 0.36, 1], delay: 0.3 }}
        >
          <h1 className={styles.headline}>{headline}</h1>
          <p className={styles.subheadline}>{subheadline}</p>
          
          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 1.0 }}
          >
            <Button href={primaryCTA.href} variant="primary" size="lg">
              {primaryCTA.text}
            </Button>
            <Button href={secondaryCTA.href} variant="outline" size="lg">
              {secondaryCTA.text}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.92, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 0.61, 0.36, 1], delay: 0.5 }}
        >
          <div className={styles.imageContainer}>
            <img
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&q=80"
              alt="Luxury nail treatment"
              className={styles.image}
            />
            <div className={styles.imageOverlay}></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

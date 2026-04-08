import { motion } from 'framer-motion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './Services.module.css';

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

interface ServicesProps {
  services: Service[];
}

export const Services: React.FC<ServicesProps> = ({ services }) => {
  // Wave pattern for staggered reveal
  const wavePattern = [0, 0.2, 0.1, 0.3];
  
  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <SectionHeading 
          title="Our Services" 
          subtitle="Discover our range of premium nail and spa treatments designed to pamper and perfect"
        />

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className={styles.card}
              initial={{ opacity: 0, y: 50, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 0.9, 
                ease: [0.34, 1.56, 0.64, 1],
                delay: wavePattern[index] || 0
              }}
              whileHover={{ 
                y: -6, 
                transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] } 
              }}
            >
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{service.icon}</span>
              </div>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

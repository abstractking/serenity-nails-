import { motion } from 'framer-motion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './Gallery.module.css';

interface GalleryItem {
  id: string;
  imageUrl: string;
  alt: string;
  category?: string;
}

interface GalleryProps {
  items: GalleryItem[];
}

export const Gallery: React.FC<GalleryProps> = ({ items }) => {
  return (
    <section id="gallery" className={styles.gallery}>
      <div className={styles.container}>
        <SectionHeading 
          title="Our Work" 
          subtitle="Browse our portfolio of stunning nail designs and transformations"
        />

        <div className={styles.grid}>
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              className={styles.item}
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                duration: 1.0, 
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.08 
              }}
              whileHover={{ 
                scale: 1.05, 
                transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] } 
              }}
            >
              <div className={styles.imageWrapper}>
                <img src={item.imageUrl} alt={item.alt} className={styles.image} />
                <div className={styles.overlay}>
                  {item.category && (
                    <span className={styles.category}>{item.category}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

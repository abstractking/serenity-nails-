import { motion } from 'framer-motion';
import { SectionHeading } from '../shared/SectionHeading';
import { Button } from '../shared/Button';
import styles from './Contact.module.css';

interface ContactProps {
  headline: string;
  subheadline: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
}

export const Contact: React.FC<ContactProps> = ({
  headline,
  subheadline,
  phone,
  email,
  address,
  hours
}) => {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <SectionHeading title={headline} subtitle={subheadline} />

        <div className={styles.grid}>
          <motion.div
            className={styles.formWrapper}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ 
              duration: 1.0, 
              ease: [0.22, 0.61, 0.36, 1] 
            }}
          >
            <form className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={styles.input}
                  placeholder="Sarah Mitchell"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={styles.input}
                  placeholder="sarah@example.com"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone" className={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className={styles.input}
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="service" className={styles.label}>Service Interest</label>
                <select id="service" name="service" className={styles.input}>
                  <option value="">Select a service...</option>
                  <option value="manicure">Luxury Manicure</option>
                  <option value="pedicure">Spa Pedicure</option>
                  <option value="nailart">Nail Art & Design</option>
                  <option value="spa">Spa Add-Ons</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  className={styles.textarea}
                  rows={4}
                  placeholder="Tell us about your preferred date and time, or any special requests..."
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="lg">
                Send Message
              </Button>
            </form>
          </motion.div>

          <motion.div
            className={styles.info}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ 
              duration: 1.0, 
              ease: [0.22, 0.61, 0.36, 1],
              delay: 0.2 
            }}
          >
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Contact Information</h3>
              
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Phone</span>
                <a href={`tel:${phone.replace(/\D/g, '')}`} className={styles.infoLink}>
                  {phone}
                </a>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Email</span>
                <a href={`mailto:${email}`} className={styles.infoLink}>
                  {email}
                </a>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Address</span>
                <p className={styles.infoText}>{address}</p>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Hours</span>
                <p className={styles.infoText}>{hours}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

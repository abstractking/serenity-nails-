import styles from './Footer.module.css';

interface FooterProps {
  businessName: string;
  phone: string;
  email: string;
  address: string;
}

export const Footer: React.FC<FooterProps> = ({ businessName, phone, email, address }) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <h3 className={styles.logo}>{businessName}</h3>
            <p className={styles.tagline}>Where Beauty Meets Relaxation</p>
          </div>

          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.label}>Phone</span>
              <a href={`tel:${phone.replace(/\D/g, '')}`} className={styles.link}>{phone}</a>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Email</span>
              <a href={`mailto:${email}`} className={styles.link}>{email}</a>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Location</span>
              <p className={styles.text}>{address}</p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {businessName}. All rights reserved.
          </p>
          <p className={styles.credit}>
            Website by <a href="/" className={styles.creditLink}>A&M Studios</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

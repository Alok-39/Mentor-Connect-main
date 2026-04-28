import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../../styles/common/Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.section}>
        <h2 className={styles.heading}>Mentor Connect</h2>
        <p className={styles.paragraph}>Providing quality services since 2024.</p>
        <Image src="/assets/logo-footer.svg" alt="Company Logo" height={70} width={220} />
      </div>

      <div className={styles.section}>
        <h2 className={styles.heading}>Useful Links</h2>
        <ul className={styles.linksList}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>

      <div className={styles.section}>
        <h2 className={styles.heading}>Contact Us</h2>
        <form className={styles.contactForm}>
          <input type="email" placeholder="Your Email" required className={styles.input} />
          <textarea placeholder="Your Message" rows="4" required className={styles.textarea}></textarea>
          <button type="submit" className={styles.button}>Send Now</button>
        </form>
      </div>
    </footer>
  );
};

export default Footer;

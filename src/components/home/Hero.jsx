import React from 'react';
import styles from '../../styles/home/Hero.module.css';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1 className={styles.mainHeading}>
          Ready to Code? <span className={styles.accentText}>Bring Your A-Game</span> to CompileX!
        </h1>
        <p className={styles.subHeading}>
          Where code battles, leaderboards, and problem-solving prowess come together. Join now and level up your coding skills!
        </p>
      </div>

      <div className={styles.heroImageWrapper}>
        <Image
          src="/assets/hero.avif"
          alt="CompileX Dashboard"
          width={1200}
          height={600}
          className={styles.heroImage}
        />
      </div>
    </section>
  );
};

export default Hero;

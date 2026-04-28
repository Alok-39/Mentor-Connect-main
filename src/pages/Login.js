import React, { useState } from 'react';
import styles from '../styles/pages/Login.module.css';

const Login = () => {
  const [isMentee, setIsMentee] = useState(true);

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <div className={styles.sectionTitle}>
          <h1>{isMentee ? 'Mentee' : 'Mentor'} Login/Register</h1>
          <button onClick={() => setIsMentee(!isMentee)}>
            Switch to {isMentee ? 'Mentor' : 'Mentee'}
          </button>
        </div>

        <div className={styles.formSection}>
          {isMentee ? (
            <div className={styles.menteeSection}>
              <h2>Mentee Login</h2>
              <form className={styles.formContainer}>
                <input type="email" placeholder="Email" required className={styles.inputField} />
                <input type="password" placeholder="Password" required className={styles.inputField} />
                <button type="submit" className={styles.submitButton}>Login</button>
              </form>

              <h2>Mentee Register</h2>
              <form className={styles.formContainer}>
                <input type="text" placeholder="Full Name" required className={styles.inputField} />
                <input type="email" placeholder="Email" required className={styles.inputField} />
                <input type="password" placeholder="Password" required className={styles.inputField} />
                <button type="submit" className={styles.submitButton}>Register</button>
              </form>
            </div>
          ) : (
            <div className={styles.mentorSection}>
              <h2>Mentor Login</h2>
              <form className={styles.formContainer}>
                <input type="email" placeholder="Email" required className={styles.inputField} />
                <input type="password" placeholder="Password" required className={styles.inputField} />
                <button type="submit" className={styles.submitButton}>Login</button>
              </form>

              <h2>Mentor Register</h2>
              <form className={styles.formContainer}>
                <input type="text" placeholder="Full Name" required className={styles.inputField} />
                <input type="email" placeholder="Email" required className={styles.inputField} />
                <input type="password" placeholder="Password" required className={styles.inputField} />
                <button type="submit" className={styles.submitButton}>Register</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;

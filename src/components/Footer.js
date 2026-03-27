import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.col}>
          <h3 className={styles.title}>The Utensil Shop</h3>
          <p className={styles.text}>Your one-stop destination for premium wholesale and retail kitchenware. Experience the perfect blend of quality and style.</p>
        </div>
        <div className={styles.col}>
          <h3 className={styles.title}>Quick Links</h3>
          <ul className={styles.links}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/retail">Retail Products</Link></li>
            <li><Link href="/wholesale">Wholesale inquiry</Link></li>
            <li><Link href="/about">About Us</Link></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h3 className={styles.title}>Contact Us</h3>
          <p className={styles.text}>123 Kitchenware Lane<br/>Culinary City, CC 12345</p>
          <p className={styles.text}>Email: support@theutensilshop.com</p>
          <p className={styles.text}>Phone: (555) 123-4567</p>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          &copy; {new Date().getFullYear()} The Utensil Shop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContent}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoRed}>The Utensil</span> Shop
        </Link>
        <nav className={styles.nav}>
          <Link href="/retail" className={styles.navLink}>Retail</Link>
          <Link href="/wholesale" className={styles.navLink}>Wholesale</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
        </nav>
        <div className={styles.actions}>
          <Link href="/cart" className={styles.cartBtn}>
            🛒 Cart <span className={styles.badge}>0</span>
          </Link>
          <Link href="/admin" className="btn-outline">
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}

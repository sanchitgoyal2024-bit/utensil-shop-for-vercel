import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}>
          <div className="container text-center">
            <h1 className={styles.heroTitle}>Premium Utensils for Every Kitchen</h1>
            <p className={styles.heroSubtitle}>Whether you need one perfect pan or wholesale sets for your restaurant, we deliver uncompromising quality.</p>
            <div className={styles.heroActions}>
              <Link href="/retail" className="btn-primary">Shop Retail</Link>
              <Link href="/wholesale" className="btn-outline" style={{ borderColor: 'white', color: 'white' }}>Wholesale Inquiry</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-8 mb-8">
        <h2 className="text-center mb-4" style={{ fontSize: '2rem', color: 'var(--primary-dark)' }}>Categories</h2>
        <div className="grid grid-cols-3">
          {[
            { name: "Pots & Pans", img: "/placeholder.png", link: "/retail?category=cookware" },
            { name: "Cutlery Sets", img: "/placeholder.png", link: "/retail?category=cutlery" },
            { name: "Serving Tools", img: "/placeholder.png", link: "/retail?category=serving" },
          ].map((cat, idx) => (
            <Link href={cat.link} key={idx} className={`card ${styles.categoryCard}`}>
              <div className={styles.catImgPlaceholder}>
                <span>{cat.name} Image</span>
              </div>
              <div className={styles.catTitle}>{cat.name}</div>
            </Link>
          ))}
        </div>
      </section>
      
      <section className={styles.features}>
        <div className="container grid grid-cols-3 text-center">
          <div>
            <h3 style={{ color: 'var(--primary)' }}>Top Quality</h3>
            <p>Sourced from the best manufacturers globally.</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--primary)' }}>Fast Shipping</h3>
            <p>Free delivery on retail orders over $50.</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--primary)' }}>Wholesale Deals</h3>
            <p>Incredible margins for bulk restaurant buyers.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

import { getProducts } from '../actions';
import Link from 'next/link';
import styles from '../retail/page.module.css';

export const metadata = { title: 'Wholesale | The Utensil Shop' };

export default async function WholesalePage() {
  const allProducts = await getProducts();
  const products = allProducts.filter(p => p.type === 'wholesale' || p.type === 'both');

  return (
    <div className="container mt-8">
      <div className={styles.wholesaleBanner}>
        <h1 className={styles.pageTitle} style={{ color: 'white' }}>Wholesale Catalog</h1>
        <p className={styles.pageDesc} style={{ color: 'var(--primary-light)' }}>
          Exclusive pricing for restaurants and bulk buyers. Minimum order quantity applies.
        </p>
      </div>

      <div className={`grid grid-cols-4 ${styles.productGrid}`}>
        {products.map(product => (
          <div key={product.id} className="card">
            <div className={styles.imageContainer}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.name} className={styles.productImage} />
            </div>
            <div className={styles.productInfo}>
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productPrice} style={{ color: 'var(--primary)' }}>
                ${product.wholesalePrice.toFixed(2)} <span style={{ fontSize: '0.8rem', color: '#999', textDecoration: 'line-through' }}>${product.price.toFixed(2)}</span>
              </p>
              <button className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                Bulk Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { getProducts } from '../actions';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = { title: 'Retail | The Utensil Shop' };

export default async function RetailPage() {
  const allProducts = await getProducts();
  const products = allProducts.filter(p => p.type === 'retail' || p.type === 'both');

  return (
    <div className="container mt-8">
      <h1 className={styles.pageTitle}>Retail Store</h1>
      <p className={styles.pageDesc}>Shop premium quality kitchenware for your home.</p>

      <div className={`grid grid-cols-4 ${styles.productGrid}`}>
        {products.map(product => (
          <div key={product.id} className="card">
            <div className={styles.imageContainer}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={product.name} className={styles.productImage} />
            </div>
            <div className={styles.productInfo}>
              <h3 className={styles.productName}>{product.name}</h3>
              <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
              <button className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

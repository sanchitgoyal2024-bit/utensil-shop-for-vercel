import { getProducts } from '../actions';
import ProductForm from './ProductForm';
import styles from './page.module.css';

export const metadata = { title: 'Admin Dashboard | Utensil Shop' };

export default async function AdminDashboard() {
  const products = await getProducts();

  return (
    <div className="container mt-8">
      <div className={styles.adminHeader}>
        <h1>Store Admin Dashboard</h1>
        <p>Manage your inventory, prices, and images from this secure panel.</p>
      </div>

      <div className="grid grid-cols-3" style={{ gridTemplateColumns: '1fr 2fr' }}>
        <div className="card" style={{ padding: '20px', alignSelf: 'start' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Add New Product</h2>
          <ProductForm />
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Current Inventory ({products.length})</h2>
          <div className={styles.productList}>
            {products.map(p => (
              <div key={p.id} className={styles.productRow}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className={styles.thumbnail} />
                  <div>
                    <h4 style={{ fontWeight: 600 }}>{p.name}</h4>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      Retail: ${p.price} | Wholesale: ${p.wholesalePrice}
                    </p>
                  </div>
                </div>
                <div className={styles.badges}>
                  <span className={styles.badge}>{p.category}</span>
                  <span className={styles.badge} style={{ background: '#e0e0e0', color: '#333' }}>{p.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

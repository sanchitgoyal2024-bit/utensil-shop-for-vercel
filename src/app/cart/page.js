import Link from 'next/link';
import { getProducts } from '../actions';

export const metadata = { title: 'Checkout | Utensil Shop' };

export default async function CartPage() {
  const products = await getProducts();
  const sampleProduct = products[0]; // mock cart item

  return (
    <div className="container mt-8" style={{ maxWidth: '800px' }}>
      <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)', marginBottom: '20px' }}>Secure Checkout</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Review your items and complete payment.</p>

      <div className="card" style={{ padding: '30px', marginBottom: '30px' }}>
        <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '15px', marginBottom: '20px' }}>Order Summary</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sampleProduct?.image || '/placeholder.png'} alt="Product" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
            <div>
              <p style={{ fontWeight: 600 }}>{sampleProduct?.name || 'Item 1'}</p>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Qty: 1</p>
            </div>
          </div>
          <p style={{ fontWeight: 600 }}>${sampleProduct?.price || '0.00'}</p>
        </div>
        
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '15px', marginTop: '15px', display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 700 }}>
          <span>Total</span>
          <span style={{ color: 'var(--primary)' }}>${sampleProduct?.price || '0.00'}</span>
        </div>
      </div>

      <div className="card" style={{ padding: '30px', backgroundColor: '#fafafa' }}>
        <h2 style={{ marginBottom: '20px' }}>Payment Integration Mockup</h2>
        <p style={{ marginBottom: '20px', lineHeight: '1.6' }}>
          This is where the seamless payment gateway (like <b>Stripe</b> or <b>Razorpay</b>) will be integrated. 
          Customers will be able to pay securely using Credit Cards, UPI, or Apple/Google Pay.
        </p>
        <button className="btn-primary" style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}>
          Pay ${sampleProduct?.price || '0.00'} Securely
        </button>
      </div>
    </div>
  );
}

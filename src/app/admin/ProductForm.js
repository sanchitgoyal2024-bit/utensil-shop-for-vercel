'use client';

import { useState } from 'react';
import { addProduct, updateProduct, deleteProduct } from '../actions';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function ProductForm({ existingProduct, onFormSubmit }) {
  const router = useRouter();
  const [formData, setFormData] = useState(
    existingProduct || {
      name: '',
      price: '',
      wholesalePrice: '',
      category: 'cookware',
      type: 'both',
      image: ''
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dataToSend = {
      ...formData,
      price: parseFloat(formData.price),
      wholesalePrice: parseFloat(formData.wholesalePrice)
    };

    if (existingProduct) {
      await updateProduct(existingProduct.id, dataToSend);
    } else {
      await addProduct(dataToSend);
    }
    
    if (onFormSubmit) onFormSubmit();
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.formGroup}>
        <label>Product Name</label>
        <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
      </div>
      <div className="grid grid-cols-2">
        <div className={styles.formGroup}>
          <label>Retail Price ($)</label>
          <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
        </div>
        <div className={styles.formGroup}>
          <label>Wholesale Price ($)</label>
          <input required type="number" step="0.01" value={formData.wholesalePrice} onChange={e => setFormData({...formData, wholesalePrice: e.target.value})} />
        </div>
      </div>
      
      <div className="grid grid-cols-2">
        <div className={styles.formGroup}>
          <label>Category</label>
          <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
            <option value="cookware">Pots & Pans</option>
            <option value="cutlery">Cutlery</option>
            <option value="serving">Serving Tools</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <label>Availability</label>
          <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
            <option value="both">Both Retail & Wholesale</option>
            <option value="retail">Retail Only</option>
            <option value="wholesale">Wholesale Only</option>
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label>Image URL</label>
        <input required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} />
        <small style={{color: '#666', marginTop: '4px', display: 'block'}}>Paste a link to your product image.</small>
      </div>

      <button type="submit" className="btn-primary" style={{width: '100%'}}>
        {existingProduct ? 'Update Product' : 'Add New Product'}
      </button>
    </form>
  );
}

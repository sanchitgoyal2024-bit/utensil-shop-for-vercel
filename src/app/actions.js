'use server';

import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'db.json');

export async function getProducts() {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data).products;
}

export async function addProduct(product) {
  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  const newProduct = { ...product, id: Date.now().toString() };
  data.products.push(newProduct);
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  return newProduct;
}

export async function updateProduct(id, updates) {
  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  const index = data.products.findIndex(p => p.id === id);
  if (index > -1) {
    data.products[index] = { ...data.products[index], ...updates };
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    return data.products[index];
  }
}

export async function deleteProduct(id) {
  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  data.products = data.products.filter(p => p.id !== id);
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

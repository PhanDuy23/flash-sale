import React, { useState } from 'react';
import Product from '../components/Product';
import './FlashSaleList.css';

// Helper: ảnh placeholder theo id (picsum.photos hỗ trợ seed)
const placeholderImage = (id) => `https://picsum.photos/seed/${id}/300/200`;

// Danh sách Flash Sale (mock - backend chưa có API list, chưa có giá)
export const INITIAL_PRODUCTS = [
  { id: 'P001', name: 'Laptop', originalPrice: 15000000, salePrice: 12000000, stock: 0, imageUrl: placeholderImage('P001') },
  { id: 'P002', name: 'Phone', originalPrice: 10000000, salePrice: 8000000, stock: 1, imageUrl: placeholderImage('P002') },
  { id: 'P003', name: 'Tablet', originalPrice: 8000000, salePrice: 6000000, stock: 600, imageUrl: placeholderImage('P003') },
  { id: 'P004', name: 'Monitor', originalPrice: 4000000, salePrice: 3000000, stock: 300, imageUrl: placeholderImage('P004') },
  { id: 'P005', name: 'Keyboard', originalPrice: 800000, salePrice: 500000, stock: 50, imageUrl: placeholderImage('P005') },
  { id: 'P006', name: 'Mouse', originalPrice: 500000, salePrice: 300000, stock: 30, imageUrl: placeholderImage('P006') },
  { id: 'P007', name: 'Headphone', originalPrice: 2000000, salePrice: 1500000, stock: 150, imageUrl: placeholderImage('P007') },
  { id: 'P008', name: 'Speaker', originalPrice: 2500000, salePrice: 2000000, stock: 200, imageUrl: placeholderImage('P008') },
  { id: 'P009', name: 'Camera', originalPrice: 12000000, salePrice: 9000000, stock: 900, imageUrl: placeholderImage('P009') },
  { id: 'P010', name: 'Smart Watch', originalPrice: 3500000, salePrice: 2500000, stock: 250, imageUrl: placeholderImage('P010') },
];

function FlashSaleList() {
  const [products] = useState(INITIAL_PRODUCTS);

  return (
    <div className="flash-sale-list">
      <h2>Flash Sale</h2>

      <div className="product-grid">
        {products.map((product) => (
          <Product
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default FlashSaleList;

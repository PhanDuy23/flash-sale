import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createOrder } from '../services/orderService';
import { INITIAL_PRODUCTS } from './FlashSaleList';
import ConfirmDialog from '../components/ConfirmDialog';
import './ProductDetail.css';

const USER_IDS = ['C001', 'C002', 'C003', 'C004', 'C005'];
const USER_ID = USER_IDS[Math.floor(Math.random() * USER_IDS.length)];

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = INITIAL_PRODUCTS.find((p) => p.id === id);

  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [dialog, setDialog] = useState({ open: false, type: 'success', title: '', message: '' });

  if (!product) {
    return (
      <div className="product-detail">
        <p className="product-detail-error">Không tìm thấy sản phẩm.</p>
        <button type="button" className="btn-back" onClick={() => navigate('/')}>
          Về trang chủ
        </button>
      </div>
    );
  }

  const { name, originalPrice, salePrice, stock, imageUrl } = product;
  const maxQty = Math.max(1, stock);
  const quantityClamped = Math.min(Math.max(1, quantity), maxQty);

  const handleBuy = async () => {
    if (quantityClamped < 1 || quantityClamped > stock) {
      setDialog({ open: true, type: 'error', title: 'Lỗi', message: 'Số lượng không hợp lệ.' });
      return;
    }
    setLoading(true);

    try {
      const data = await createOrder({
        userId: USER_ID,
        productId: product.id,
        quantity: quantityClamped,
      });
      if (data.success) {
        setDialog({
          open: true,
          type: 'success',
          title: 'Thành công',
          message: data.message || 'Đặt hàng thành công!',
        });
      } else {
        setDialog({
          open: true,
          type: 'error',
          title: 'Thất bại',
          message: data.message || 'Đặt hàng thất bại',
        });
      }
    } catch (err) {
      setDialog({
        open: true,
        type: 'error',
        title: 'Lỗi',
        message: err.response?.data?.message || 'Lỗi kết nối. Kiểm tra backend đã chạy chưa.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-detail-container">
      <div className="product-detail">
        <button type="button" className="btn-back" onClick={() => navigate('/')}>
          ← Quay lại
        </button>

        <div className="product-detail-content">
          {imageUrl && (
            <div className="product-detail-image-wrap">
              <img src={imageUrl} alt={name} className="product-detail-image" />
            </div>
          )}
          <div className="product-detail-info">
            <h1 className="product-detail-name">{name}</h1>
            <div className="product-detail-prices">
              <span className="original-price">{formatPrice(originalPrice)}</span>
              <span className="sale-price">{formatPrice(originalPrice*0.5)}</span>
            </div>
            <div className="product-detail-stock">Còn lại: {stock}</div>

            <div className="quantity-row">
              <span className="quantity-label">Số lượng:</span>
              <div className="quantity-selector">
                <button
                  type="button"
                  className="quantity-btn"
                  disabled={quantityClamped <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                >
                  −
                </button>
                <span className="quantity-value">{quantityClamped}</span>
                <button
                  type="button"
                  className="quantity-btn"
                  disabled={quantityClamped >= stock}
                  onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                  aria-label="Tăng số lượng"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className="btn-buy"
              disabled={stock < 1 || loading}
              onClick={handleBuy}
            >
              {loading ? 'Đang xử lý...' : 'Mua hàng'}
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={dialog.open}
        onClose={() => setDialog((d) => ({ ...d, open: false }))}
        type={dialog.type}
        title={dialog.title}
        message={dialog.message}
      />
    </div>
  );
}

export default ProductDetail;

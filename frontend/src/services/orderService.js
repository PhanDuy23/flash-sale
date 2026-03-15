import axios from 'axios';

const API_BASE = 'http://localhost:8081/api/flash-sale';

const orderApi = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Đặt hàng Flash Sale
 * @param {Object} params
 * @param {string} params.userId - ID người dùng
 * @param {string} params.productId - ID sản phẩm
 * @param {number} params.quantity - Số lượng
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export async function createOrder({ userId, productId, quantity }) {
  const { data } = await orderApi.post('/order', {
    userId,
    productId,
    quantity,
  });
  return data;
}

export default { createOrder };

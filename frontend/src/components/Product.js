import React from 'react';
import './Product.css';
import { useNavigate } from 'react-router-dom';

function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

function Product({ product }) {
    const { name, originalPrice, salePrice, stock, imageUrl } = product;
    const navigate = useNavigate();


    return (
        <article className="product-card">
            {imageUrl && (
                <div className="product-image-wrap">
                    <img src={imageUrl} alt={name} className="product-image" />
                </div>
            )}

            <div className="product-name-stock">
                <h3 className="product-name">{name}</h3>
                <div className="product-stock">Còn lại: {stock}</div>
            </div>
            <div className="product-prices">
                <span className="original-price">{formatPrice(originalPrice)}</span>
                <span className="sale-price">{formatPrice(originalPrice*0.5)}</span>
                {/* <span className="product-stock">Còn lại: {stock}</span> */}
            </div>
            {/* <div className="product-stock">Còn lại: {stock}</div> */}
            <button
                type="button"
                className="btn-buy"
                disabled={stock < 1}
                onClick={() => navigate(`/product-detail/${product.id}`)}
            >
                Mua ngay
            </button>
        </article>
    );
}

export default Product;

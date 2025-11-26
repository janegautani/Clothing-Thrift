import React from "react";
import { Link } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";
import { formatPrice } from "../utils/format";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart, increaseStock, decreaseStock } = useProductContext();
  const handleAdd = () => addToCart(product, { size: null, qty: 1 });
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} className="card-img" /></Link>
      <div className="card-body">
        <Link to={`/product/${product.id}`} className="card-name">{product.name}</Link>
        <p className="card-price">{formatPrice(product.price)}</p>
        <div style={{display:'flex',alignItems:'center',gap:8,marginTop:6}}>
          <small style={{color: product.stock>0 ? '#2ecc71' : '#e74c3c', fontWeight:600}}>Stock: {product.stock ?? 0}</small>
          <div style={{marginLeft:'auto', display:'flex', gap:6}}>
            <button className="view-btn" onClick={() => {
              // decrease stock manually
              // use context function
            }}> </button>
          </div>
        </div>
        <div className="card-actions">
        <div className="card-footer">
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <button className="stock-btn" onClick={(e)=>{ e.stopPropagation(); decreaseStock(product.id, 1); }} disabled={(product.stock ?? 0) < 1}>−</button>
            <span className="stock-count">{product.stock ?? 0} in stock</span>
            <button className="stock-btn" onClick={(e)=>{ e.stopPropagation(); increaseStock(product.id, 1); }}>+</button>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <button className="card-btn" onClick={handleAdd} disabled={(product.stock ?? 0) < 1}>{(product.stock ?? 0) < 1 ? 'Out of stock' : 'Add to Cart'}</button>
            <span className="price">{formatPrice(product.price)}</span>
          </div>
        </div>
          <Link to={`/product/${product.id}`} className="view-btn">View</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

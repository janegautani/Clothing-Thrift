import React from "react";
import { useParams } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";
import { formatPrice } from "../utils/format";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { products, addToCart, increaseStock, decreaseStock } = useProductContext();
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <p style={{ padding: "20px" }}>Product not found.</p>;

  return (
    <div className="details-container">
      <img src={product.image} alt={product.name} className="details-img" />
      <div className="details-info">
        <h2>{product.name}</h2>
        <p className="details-price">{formatPrice(product.price)}</p>
        <p style={{fontWeight:600}}>Stock: {product.stock ?? 0}</p>
        <p>{product.description}</p>
        <div style={{display:'flex',gap:10,alignItems:'center'}}>
          <button onClick={() => addToCart(product, { qty: 1 })} className="details-btn" disabled={(product.stock ?? 0) < 1}>Add to Cart</button>
          <button onClick={() => {
            const confirmAdd = window.prompt('Add how many to stock?', '1');
            const n = parseInt(confirmAdd);
            if (!Number.isNaN(n) && n>0) {
              increaseStock(product.id, n);
            }
          }} className="details-btn" style={{background:'#667eea'}}>+ Stock</button>
          <button onClick={() => {
            const confirmRem = window.prompt('Remove how many from stock?', '1');
            const n = parseInt(confirmRem);
            if (!Number.isNaN(n) && n>0) {
              decreaseStock(product.id, n);
            }
          }} className="details-btn" style={{background:'#e74c3c'}}>− Stock</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

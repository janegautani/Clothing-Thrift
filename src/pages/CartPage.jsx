import React from "react";
import { useProductContext } from "../context/ProductContext";
import { formatPrice } from "../utils/format";
import "./CartPage.css";

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, cartSubtotal, clearCart } = useProductContext();

  if (cart.length === 0)
    return <p style={{ padding: "18px" }}>Your cart is empty.</p>;

  return (
    <div className="cart-container">
      {cart.map((item, index) => (
        <div className="cart-item" key={index}>
          <img src={item.image} alt={item.name} />
          <div className="cart-info">
            <h3>{item.name}</h3>
            {item.size && <p>Size: {item.size}</p>}
            <p>{formatPrice(item.price)} x
              <input type="number" value={item.quantity} min="1"
                onChange={(e) => updateQuantity(index, parseInt(e.target.value))} />
            </p>
          </div>
          <button className="remove-btn" onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))}
      <h3 className="cart-subtotal">Subtotal: {formatPrice(cartSubtotal)}</h3>
      <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
    </div>
  );
};

export default CartPage;

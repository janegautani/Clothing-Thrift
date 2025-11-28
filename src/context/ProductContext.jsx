import { createContext, useContext, useState } from "react";
import { initialProducts } from "../data/products";
import { useNotification } from "./NotificationContext";

const ProductContext = createContext();
export const useProductContext = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { notify } = useNotification();

  // Increase product stock (admin control)
  const increaseStock = (productId, amount = 1) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: (p.stock || 0) + amount } : p))
    );
  };

  // Decrease product stock (used when adding to cart)
  const decreaseStock = (productId, amount = 1) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, (p.stock || 0) - amount) } : p
      )
    );
  };

  // Add new product
  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  // Add to cart
  const addToCart = (product, options = { size: null, qty: 1 }) => {
    const qty = options.qty ?? options.quantity ?? 1;
    const size = options.size ?? null;

    const prodIndex = products.findIndex((p) => p.id === product.id);
    if (prodIndex === -1) return;
    const available = products[prodIndex].stock ?? 0;
    if (available < qty) {
      notify && notify("Not enough stock available", "error");
      return;
    }

    // decrease stock
    decreaseStock(product.id, qty);

    // if same product+size exists in cart, increase its quantity
    const existingIndex = cart.findIndex(
      (c) => c.id === product.id && (c.size ?? null) === size
    );
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: (updated[existingIndex].quantity || 1) + qty,
      };
      setCart(updated);
      notify && notify(`${product.name} added to cart`, "success");
    } else {
      setCart([...cart, { ...product, size, quantity: qty }]);
      notify && notify(`${product.name} added to cart`, "success");
    }
  };

  // Remove from cart
  const removeFromCart = (index) => {
    const updated = [...cart];
    const item = updated[index];
    if (item) {
      // return stock back
      increaseStock(item.id, item.quantity || 1);
    }
    updated.splice(index, 1);
    setCart(updated);
  };

  // Update quantity
  const updateQuantity = (index, qty) => {
    if (qty < 1) return;
    const updated = [...cart];
    const item = updated[index];
    if (!item) return;
    const oldQty = item.quantity || 1;
    const diff = qty - oldQty;
    const prodIndex = products.findIndex((p) => p.id === item.id);
    if (diff > 0) {
      // need to decrease stock by diff
      const available = products[prodIndex]?.stock ?? 0;
      if (available < diff) {
        notify && notify("Not enough stock to increase quantity", "error");
        return;
      }
      decreaseStock(item.id, diff);
    } else if (diff < 0) {
      // return stock
      increaseStock(item.id, -diff);
    }
    updated[index] = { ...item, quantity: qty };
    setCart(updated);
  };

  // Clear cart
  const clearCart = () => setCart([]);

  // Compute subtotal
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  // Compute cart items count
  const cartItemsCount = cart.length;

  return (
    <ProductContext.Provider
      value={{
        products,
        cart,
        search,
        setSearch,
        category,
        setCategory,
        addProduct,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartItemsCount,
        increaseStock,
        decreaseStock,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

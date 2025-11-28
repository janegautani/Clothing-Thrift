import React, { useState } from "react";
import { useProductContext } from "../context/ProductContext";
import { useNotification } from "../context/NotificationContext";

const AddProduct = () => {
  const { addProduct } = useProductContext();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Tops");
  const [description, setDescription] = useState("");

  const { notify } = useNotification();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !image) {
      notify && notify("Please fill all fields", "error");
      return;
    }
    addProduct({ id: Date.now(), name, price: parseInt(price), image, category, description });
    setName(""); setPrice(""); setImage(""); setCategory("Tops"); setDescription("");
    notify && notify("Product added!", "success");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "18px", maxWidth: "480px", margin: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
      <h2>Add New Product</h2>
      <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
      <input type="text" placeholder="Image URL" value={image} onChange={e => setImage(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Tops</option>
        <option>Jackets</option>
        <option>Bottoms</option>
        <option>Dresses</option>
      </select>
      <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} rows="4" />
      <button type="submit" style={{ padding: "10px", background: "#ff8c94", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>Add Product</button>
    </form>
  );
};

export default AddProduct;

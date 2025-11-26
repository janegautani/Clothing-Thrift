import React from "react";
import ProductCard from "./ProductCard";
import { useProductContext } from "../context/ProductContext";
import "./ProductList.css";

const ProductList = () => {
  const { products, search, category } = useProductContext();
  const filtered = products.filter(p => (category === "All" || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()));

  return (<div className="product-container">{filtered.map(p => <ProductCard key={p.id} product={p} />)}
    {filtered.length === 0 && <p className="no-items">No products found.</p>}
  </div>);
};

export default ProductList;

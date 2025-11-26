import React from "react";
import Hero from "../components/Hero";
import ProductList from "../components/ProductList";

const Home = () => {
  return (
    <div>
      <Hero />
      <h2 style={{ padding: "12px 18px" }}>Featured Products</h2>
      <ProductList />
    </div>
  );
};

export default Home;

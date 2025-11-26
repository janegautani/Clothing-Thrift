import React from "react";
import { Link } from "react-router-dom";
import { useProductContext } from "../context/ProductContext";
import "./Navbar.css";

const Navbar = () => {
    const { setSearch, setCategory, cartItemsCount } = useProductContext();

    return (
        <nav className="navbar">
            <div className="nav-left">
                <h2 className="logo"><Link to="/">Clothing Store</Link></h2>
            </div>

            <div className="nav-center">
                <input type="text" placeholder="Search clothing..." className="search" onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div className="nav-right">
                <select className="category-select" onChange={(e) => setCategory(e.target.value)}>
                    <option value="All">All Categories</option>
                    <option>Tops</option>
                    <option>Jackets</option>
                    <option>Bottoms</option>
                    <option>Dresses</option>
                </select>

                <div className="nav-links">
                    <Link to="/products">Shop</Link>
                    <Link to="/add-product">Add Product</Link>
                    <Link to="/cart" className="cart-link">🛒<span className="cart-badge">{cartItemsCount}</span></Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

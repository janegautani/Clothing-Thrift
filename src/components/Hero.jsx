import "./Hero.css";
import { Link } from "react-router-dom";

const Hero = () => (
  <section className="hero">
    <div className="hero-background">
      <div className="animated-shape shape-1"></div>
      <div className="animated-shape shape-2"></div>
      <div className="animated-shape shape-3"></div>
    </div>
    <div className="hero-content">
      <div className="hero-text">
        <h1 className="hero-title">Style Starts Here</h1>
        <p className="hero-subtitle">Discover trendy outfits perfect for every season</p>
        <p className="hero-description">Curated vintage and branded thrift collection for the modern fashionista</p>
        <Link to="/products" className="hero-btn">Explore Collection</Link>
      </div>
      <div className="hero-image">
        <div className="image-placeholder"></div>
      </div>
    </div>
  </section>
);

export default Hero;

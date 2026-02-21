import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../data/product";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id));
  const [mainImage, setMainImage] = useState(
    product ? product.images[0] : ""
  );

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product Not Found</h2>;
  }

  return (
    <div className="product-page">
      {/* BACK BUTTON */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="product-container">
        {/* IMAGE SECTION */}
        <div className="product-images">
          <img
            src={mainImage}
            alt={product.name}
            className="main-image"
          />

          <div className="thumbnails">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="thumb"
                onClick={() => setMainImage(img)}
                className={mainImage === img ? "thumb active" : "thumb"}
              />
            ))}
          </div>
        </div>

        {/* DETAILS SECTION */}
        <div className="product-details">
        
          <h1>{product.name}</h1>

          <ul>
            {product.description.map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ul>

          {/* ✅ PROFESSIONAL PRICE */}
          <p className="price">{formatPrice(product.price)}</p>

          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* 🔥 MOBILE STICKY BAR */}
      <div className="mobile-sticky-bar">
        <div className="sticky-price">
          {formatPrice(product.price)}
        </div>

        <div className="sticky-actions">
          <button
            className="sticky-buy"
            onClick={() => {
              addToCart(product);
              navigate("/checkout");
            }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
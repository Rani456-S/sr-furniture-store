import { useLocation, useNavigate } from "react-router-dom";
import products from "../data/product"; // ✅ your file name is product.js
import "./Category.css"; // reuse card styles

export default function SearchResults() {
  const { search } = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(search).get("q") || "";

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="category-container">
      <h2 className="category-title">
        Search results for "{query}"
      </h2>

      {filtered.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="product-grid">
          {filtered.map((p) => (
            <div className="product-card" key={p.id}>
              <img src={p.images[0]} alt={p.name} />

              <div className="product-info">
                <h3>{p.name}</h3>
                <p>₹{p.price}</p>

                {/* ✅ VIEW DETAILS BUTTON */}
                <button
                  onClick={() => navigate(`/product/${p.id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
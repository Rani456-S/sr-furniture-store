import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cart } = useCart();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo" onClick={() => navigate("/")}>
        Home
      </div>

      {/* ✅ ONE SEARCH BAR */}
      {/* ✅ ONE SEARCH BAR */}
<form className="search-box" onSubmit={handleSearch}>
  <span className="search-icon">🔍</span>

  <input
    type="text"
    placeholder="Search products"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
  />
</form>

      {/* RIGHT LINKS */}
      <div className="nav-links">
        <span onClick={() => navigate("/cart")}>
          🛒 Cart
          {cartCount > 0 && (
            <b className="cart-count">{cartCount}</b>
          )}
        </span>

        <span onClick={() => navigate("/report")}>📊 Report</span>
      </div>
    </nav>
  );
}
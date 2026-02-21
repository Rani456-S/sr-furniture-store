import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import products from "../data/product";
import "./Category.css";
import { formatPrice } from "../utils/formatPrice";

export default function Category() {
  const { name } = useParams();
  const navigate = useNavigate();

  /* ================= BASE PRODUCTS ================= */
  const categoryProducts = useMemo(() => {
    return products.filter(
      (p) => p.category.toLowerCase() === name.toLowerCase()
    );
  }, [name]);

  /* ================= STATE ================= */
  const [filtered, setFiltered] = useState(categoryProducts);
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedRating, setSelectedRating] = useState(null);

  const [openFilters, setOpenFilters] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [openRating, setOpenRating] = useState(true);

  // 🔥 MOBILE FILTER
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  /* ================= APPLY FILTERS ================= */
  useEffect(() => {
    let result = categoryProducts;

    if (selectedPrices.length > 0) {
      result = result.filter((p) =>
        selectedPrices.some(
          (r) => p.price >= r.min && p.price <= r.max
        )
      );
    }

    if (selectedRating) {
      result = result.filter((p) => p.rating >= selectedRating);
    }

    setFiltered(result);
  }, [selectedPrices, selectedRating, categoryProducts]);

  /* ================= PRICE TOGGLE ================= */
  const togglePrice = (min, max) => {
    const key = `${min}-${max}`;
    setSelectedPrices((prev) =>
      prev.some((r) => `${r.min}-${r.max}` === key)
        ? prev.filter((r) => `${r.min}-${r.max}` !== key)
        : [...prev, { min, max }]
    );
  };

  /* ================= RESET ================= */
  const resetFilters = () => {
    setSelectedPrices([]);
    setSelectedRating(null);
    setFiltered(categoryProducts);
  };

  /* ================= FILTER UI ================= */
  const FiltersUI = () => (
    <>
      <h3 onClick={() => setOpenFilters(!openFilters)}>
        Filters {openFilters ? "▲" : "▼"}
      </h3>

      {openFilters && (
        <>
          {/* PRICE */}
          <div className="filter-section">
            <h4 onClick={() => setOpenPrice(!openPrice)}>
              Price {openPrice ? "▲" : "▼"}
            </h4>

            {openPrice && (
              <div className="filter-options">
                <label>
                  <input
                    type="checkbox"
                    onChange={() => togglePrice(0, 10000)}
                    checked={selectedPrices.some(
                      (r) => r.min === 0 && r.max === 10000
                    )}
                  />
                  Below ₹10,000
                </label>

                <label>
                  <input
                    type="checkbox"
                    onChange={() => togglePrice(10000, 20000)}
                    checked={selectedPrices.some(
                      (r) => r.min === 10000 && r.max === 20000
                    )}
                  />
                  ₹10k – ₹20k
                </label>

                <label>
                  <input
                    type="checkbox"
                    onChange={() => togglePrice(20000, 30000)}
                    checked={selectedPrices.some(
                      (r) => r.min === 20000 && r.max === 30000
                    )}
                  />
                  ₹20k – ₹30k
                </label>

                <label>
                  <input
                    type="checkbox"
                    onChange={() => togglePrice(30000, 1000000)}
                    checked={selectedPrices.some((r) => r.min === 30000)}
                  />
                  Above ₹30k
                </label>
              </div>
            )}
          </div>

          {/* ⭐ RATING */}
          <div className="filter-section">
            <h4 onClick={() => setOpenRating(!openRating)}>
              Rating {openRating ? "▲" : "▼"}
            </h4>

            {openRating && (
              <div className="rating-filter">
                {[4, 3, 2].map((r) => (
                  <label key={r} className="rating-row">
                    <input
                      type="radio"
                      name="rating"
                      checked={selectedRating === r}
                      onChange={() => setSelectedRating(r)}
                    />
                    <span className="rating-stars">
                      {"★".repeat(r)}
                      {"☆".repeat(5 - r)}
                    </span>
                    <span className="rating-text">&nbsp;&amp; up</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <button className="reset-btn" onClick={resetFilters}>
            Reset
          </button>
        </>
      )}
    </>
  );

  /* ================= UI ================= */
  return (
    <div className="category-page">
      {/* DESKTOP FILTERS */}
      <aside className="filters desktop-only">
        <FiltersUI />
      </aside>

      {/* PRODUCTS */}
      <section className="products">
        <h2>{name}</h2>

        {filtered.length === 0 ? (
          <p>No products found</p>
        ) : (
          <div className="product-grid">
            {filtered.map((p) => (
              <div className="product-card" key={p.id}>
                <img src={p.images[0]} alt={p.name} />

                <h3>{p.name}</h3>

                <p className="price">{formatPrice(p.price)}</p>

                {/* ⭐ GOLD STARS */}
                <div className="stars">
                  <span className="filled">
                    {"★".repeat(Math.round(p.rating))}
                  </span>
                  <span className="empty">
                    {"☆".repeat(5 - Math.round(p.rating))}
                  </span>
                </div>

                <button onClick={() => navigate(`/product/${p.id}`)}>
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 📱 MOBILE FILTER BUTTON */}
      <button
        className="mobile-filter-btn"
        onClick={() => setShowMobileFilters(true)}
      >
        Filters
      </button>

      {/* 📱 MOBILE FILTER DRAWER */}
      {showMobileFilters && (
        <div className="filter-overlay" onClick={() => setShowMobileFilters(false)}>
          <div className="filter-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span>Filters</span>
              <span onClick={() => setShowMobileFilters(false)}>✕</span>
            </div>
            <FiltersUI />
          </div>
        </div>
      )}
    </div>
  );
}
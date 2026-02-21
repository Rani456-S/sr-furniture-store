import { useNavigate, useLocation } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔹 READ PRICE FILTER FROM URL
  const params = new URLSearchParams(location.search);
  const price = params.get("price");

  // 🔹 CATEGORIES (YOUR EXISTING CODE)
  const categories = [
    { name: "Sofas", image: "/assets/sofas/sofa1.jpg" },
    { name: "Beds", image: "/assets/beds/bed1.jpg" },
    { name: "Chairs", image: "/assets/chairs/chair1.jpg" },
    { name: "Recliners", image: "/assets/recliners/recliner1.jpg" },
  ];

  // 🔹 PRODUCTS (ADD PRICE FOR FILTER)
  const products = [
    {
      id: 1,
      name: "Comfort Sofa",
      category: "Sofas",
      price: 15000,
      image: "/assets/sofas/sofa1.jpg",
    },
    {
      id: 2,
      name: "Budget Chair",
      category: "Chairs",
      price: 8000,
      image: "/assets/chairs/chair1.jpg",
    },
    {
      id: 3,
      name: "Premium Bed",
      category: "Beds",
      price: 28000,
      image: "/assets/beds/bed1.jpg",
    },
    {
      id: 4,
      name: "Luxury Recliner",
      category: "Recliners",
      price: 22000,
      image: "/assets/recliners/recliner1.jpg",
    },
  ];

  // 🔹 PRICE FILTER LOGIC
  const filteredProducts = products.filter((p) => {
    if (price === "low") return p.price < 10000;
    if (price === "mid") return p.price >= 10000 && p.price <= 20000;
    if (price === "high") return p.price > 20000;
    return true; // no filter
  });

  return (
    <div className="home">
      <h1 className="home-title"> SR Furniture Store</h1>

      {/* 🔹 SHOW FILTERED PRODUCTS IF FILTER APPLIED */}
      {price && (
        <>
          <h2 className="section-title">Filtered Products</h2>
          <div className="grid">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="card"
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <img src={item.image[0]} alt={item.name} />
                <div className="card-title">{item.name}</div>
                <div className="price">₹{item.price}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 🔹 CATEGORIES (ALWAYS SHOW) */}
      <h2 className="section-title">Categories</h2>
      <div className="grid">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="card"
            onClick={() => navigate(`/category/${cat.name}`)}
          >
            <img src={cat.image} alt={cat.name} />
            <div className="card-title">{cat.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
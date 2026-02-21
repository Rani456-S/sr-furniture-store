import { useNavigate } from "react-router-dom";

export default function CategoryCard({ category }) {
  const navigate = useNavigate();

  return (
    <div
      className="category-card"
      onClick={() => navigate(`/category/${category.name}`)}
      style={{
        backgroundImage: `url(${category.image})`,
      }}
    >
      <div className="overlay">
        <h2>{category.name}</h2>
      </div>
    </div>
  );
}
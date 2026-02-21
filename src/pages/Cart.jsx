import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";
import "./Cart.css";

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalAmount,
    MAX_QTY,
  } = useCart();

  const navigate = useNavigate();

  if (cart.length === 0) {
    return <h2 className="empty-cart">Your cart is empty</h2>;
  }

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <div className="cart-info">
            <h4>{item.name}</h4>

            {/* ✅ PRICE WITH ₹ FORMAT */}
            <p className="price">{formatPrice(item.price)}</p>
          </div>

          <div className="cart-actions">
            <button
              className="qty-btn"
              onClick={() => decreaseQty(item.id)}
            >
              −
            </button>

            <span className="qty">{item.qty}</span>

            <button
              className="qty-btn"
              onClick={() => increaseQty(item.id)}
              disabled={item.qty >= MAX_QTY}
            >
              +
            </button>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* ✅ TOTAL WITH ₹ FORMAT */}
      <div className="cart-summary">
        <h3>Total: {formatPrice(totalAmount)}</h3>

        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout")}
        >
          Proceed to Buy
        </button>
      </div>
    </div>
  );
}
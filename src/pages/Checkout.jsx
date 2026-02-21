import { useState } from "react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  // 🔹 Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // 🔹 Validation
  const validate = () => {
    let err = {};

    if (!/^[A-Za-z\s]{1,50}$/.test(name)) {
      err.name = "Name only alphabets (max 50)";
    }

    if (!/^[^\s@]+@[^\s@]+\.(com)$/.test(email)) {
      err.email = "Enter valid email (example@gmail.com)";
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      err.phone = "Phone must be 10 digits";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // 🔹 PLACE ORDER
  const placeOrder = () => {
    if (!validate()) return;

    const orders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const orderId = "ORD-" + Date.now();

    orders.push({
      orderId,
      buyer: { name, email, phone },
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        qty: item.qty,
        price: item.price,
      })),
      total,
      date: new Date().toLocaleString(),
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    clearCart();

    alert(
      `✅ Order Placed Successfully!\n\nOrder ID: ${orderId}\nTotal: ${formatPrice(
        total
      )}`
    );

    setName("");
    setEmail("");
    setPhone("");
    setErrors({});

    navigate("/");
  };

  return (
    <div className="checkout-wrapper">
      <div className="checkout-card">
        <h2>Checkout</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {errors.phone && <p className="error">{errors.phone}</p>}

        <h3>Total: {formatPrice(total)}</h3>

        <button onClick={placeOrder}>Place Order</button>
      </div>
    </div>
  );
}
import { Navigate, useNavigate } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";
import "./AdminReport.css";

export default function AdminReport() {
  const navigate = useNavigate();

  // 🔐 Admin protection
  const isAdmin = localStorage.getItem("isAdmin");
  if (isAdmin !== "true") {
    return <Navigate to="/admin" replace />;
  }

  // ✅ Safe orders read
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="admin-report-page">
      <div className="admin-report-card">
        <h2>Admin Report</h2>

        {orders.length === 0 ? (
          <p className="no-orders">No Orders Found</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order, i) => (
                  <tr key={i}>
                    <td>{order.orderId || "-"}</td>
                    <td>{order.buyer?.name || "-"}</td>
                    <td>{order.buyer?.email || "-"}</td>
                    <td>{order.buyer?.phone || "-"}</td>
                    <td>{order.date || "-"}</td>

                    <td>
                      {(order.items || []).map((it, idx) => (
                        <div key={idx}>
                          {it.name} × {it.qty}
                        </div>
                      ))}
                    </td>

                    {/* ✅ PERFECT ₹ FORMAT */}
                    <td>{formatPrice(order.total || 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("isAdmin");
            navigate("/admin");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
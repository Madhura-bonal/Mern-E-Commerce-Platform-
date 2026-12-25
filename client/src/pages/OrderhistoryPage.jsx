import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { useAuth } from "../context/AuthContext";
import { Package, Calendar, MapPin, CreditCard } from "lucide-react";

const OrderHistoryPage = () => {
  const { orders } = useStore();
  const { user } = useAuth();

  // Show orders for logged-in user (or all guest orders if not logged in)
  const userOrders = user
    ? orders.filter((o) => o.customerEmail === user.email)
    : orders;

  const getStatusStyle = (status) => {
    if (status === "Delivered") return { background: "#dcfce7", color: "#15803d" };
    if (status === "Shipped") return { background: "#dbeafe", color: "#1d4ed8" };
    return { background: "#fef3c7", color: "#b45309" };
  };

  if (userOrders.length === 0) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "60px 20px" }}>
        <Package size={52} color="#94a3b8" style={{ marginBottom: "15px" }} />
        <h2>No orders placed yet</h2>
        <p style={{ color: "#64748b", margin: "10px 0 20px" }}>
          Once you place an order at checkout, it will appear here.
        </p>
        <Link to="/" className="add-btn" style={{ textDecoration: "none", display: "inline-block" }}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "24px" }}>My Orders ({userOrders.length})</h2>

      <div style={{ display: "grid", gap: "20px" }}>
        {userOrders.map((order) => (
          <div
            key={order._id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            }}
          >
            {/* Order Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #e2e8f0",
                paddingBottom: "14px",
                marginBottom: "16px",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <div>
                <span style={{ fontWeight: "700", fontSize: "1.05rem", marginRight: "12px" }}>
                  Order #{order._id}
                </span>
                <span style={{ fontSize: "0.85rem", color: "#64748b", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <Calendar size={14} /> {order.date}
                </span>
              </div>

              <span
                style={{
                  ...getStatusStyle(order.status),
                  padding: "5px 12px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                }}
              >
                {order.status}
              </span>
            </div>

            {/* Ordered Items */}
            <div style={{ display: "grid", gap: "12px", marginBottom: "16px" }}>
              {order.items.map((item) => (
                <div key={item.cartKey} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "55px", height: "55px", objectFit: "cover", borderRadius: "8px" }}
                    />
                    <div>
                      <p style={{ fontWeight: "600" }}>{item.name}</p>
                      <p style={{ fontSize: "0.8rem", color: "#64748b" }}>
                        Size: {item.selectedSize} | Color: {item.selectedColor} | Qty: {item.qty}
                      </p>
                    </div>
                  </div>
                  <span style={{ fontWeight: "600" }}>
                    ₹{(item.price * item.qty).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer Info */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#f8fafc",
                padding: "12px 16px",
                borderRadius: "10px",
                flexWrap: "wrap",
                gap: "10px",
                fontSize: "0.9rem",
              }}
            >
              <div style={{ color: "#475569", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <MapPin size={15} color="#2563eb" /> {order.shippingAddress}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <CreditCard size={15} color="#2563eb" /> {order.paymentMethod}
                </span>
              </div>

              <div style={{ fontSize: "1.05rem", fontWeight: "700" }}>
                Total Paid: ₹{order.totalAmount.toLocaleString("en-IN")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { CheckCircle, MapPin, CreditCard } from "lucide-react";

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useStore();
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [orderPlaced, setOrderPlaced] = useState(false);

    const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!address || !city || !pincode || !phone) {
      alert("Please fill in all shipping address details.");
      return;
    }

    placeOrder({
      customerName: user?.name || "Customer",
      customerEmail: user?.email || "guest@example.com",
      items: cartItems,
      totalAmount: totalPrice,
      shippingAddress: `${address}, ${city} - ${pincode}`,
      phone,
      paymentMethod,
    });

    setOrderPlaced(true);
    clearCart();
  };


  // Order Confirmation Screen
  if (orderPlaced) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "60px 20px" }}>
        <CheckCircle size={64} color="#16a34a" style={{ marginBottom: "16px" }} />
        <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>Order Placed Successfully!</h2>
        <p style={{ color: "#64748b", maxWidth: "450px", margin: "0 auto 24px" }}>
          Thank you, <strong>{user?.name || "Customer"}</strong>! Your order has been confirmed and will be delivered to <strong>{city} ({pincode})</strong>.
        </p>
        <Link to="/" className="add-btn" style={{ textDecoration: "none", display: "inline-block", padding: "12px 24px" }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "24px" }}>Checkout</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", alignItems: "start" }}>
        {/* Left: Shipping & Payment Form */}
        <form onSubmit={handlePlaceOrder} style={{ background: "white", padding: "24px", borderRadius: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <h3 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "18px" }}>
            <MapPin size={20} color="#2563eb" /> Shipping Address
          </h3>

          <div style={{ display: "grid", gap: "14px", marginBottom: "24px" }}>
            <input
              type="text"
              placeholder="Street Address / Flat No."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={inputStyle}
              required
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={inputStyle}
                required
              />
              <input
                type="text"
                placeholder="Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <h3 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
            <CreditCard size={20} color="#2563eb" /> Payment Method
          </h3>

          <div style={{ display: "grid", gap: "10px", marginBottom: "24px" }}>
            {["Cash on Delivery", "UPI / QR Code", "Credit / Debit Card"].map((method) => (
              <label
                key={method}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px",
                  border: `1px solid ${paymentMethod === method ? "#2563eb" : "#cbd5e1"}`,
                  borderRadius: "8px",
                  cursor: "pointer",
                  background: paymentMethod === method ? "#eff6ff" : "white",
                }}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                />
                <span style={{ fontWeight: "500" }}>{method}</span>
              </label>
            ))}
          </div>

          <button type="submit" className="add-btn" style={{ width: "100%", padding: "14px", fontSize: "1rem" }}>
            Place Order (₹{totalPrice.toLocaleString("en-IN")})
          </button>
        </form>

        {/* Right: Order Summary */}
        <div style={{ background: "white", padding: "24px", borderRadius: "14px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <h3 style={{ marginBottom: "16px" }}>Order Summary</h3>

          <div style={{ display: "grid", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "16px", marginBottom: "16px" }}>
            {cartItems.map((item) => (
              <div key={item.cartKey} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.95rem" }}>
                <div>
                  <p style={{ fontWeight: "600" }}>{item.name} × {item.qty}</p>
                  <p style={{ fontSize: "0.8rem", color: "#64748b" }}>
                    Size: {item.selectedSize} | Color: {item.selectedColor}
                  </p>
                </div>
                <span style={{ fontWeight: "600" }}>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", color: "#64748b" }}>
            <span>Delivery Charges</span>
            <span style={{ color: "#16a34a", fontWeight: "600" }}>FREE</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.2rem", fontWeight: "700", marginTop: "12px" }}>
            <span>Total Payable</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  fontSize: "0.95rem",
  outline: "none",
};

export default CheckoutPage;

import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const CartPage = () => {
  const { cartItems, updateQty, removeFromCart, totalPrice } = useCart();
  const { user } = useAuth();

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "60px 20px" }}>
        <ShoppingBag size={48} color="#94a3b8" style={{ marginBottom: "15px" }} />
        <h2>Your cart is empty</h2>
        <p style={{ color: "#64748b", margin: "10px 0 20px" }}>Looks like you haven't added anything yet.</p>
        <Link to="/" className="add-btn" style={{ textDecoration: "none", display: "inline-block" }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>Your Shopping Cart</h2>

      <div style={{ display: "grid", gap: "15px", marginBottom: "25px" }}>
        {cartItems.map((item) => (
          <div
            key={item.cartKey}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "white",
              padding: "16px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px" }}
              />
              <div>
                <h4 style={{ marginBottom: "6px" }}>{item.name}</h4>
                
                {/* Selected Size & Color Badges */}
                <div style={{ display: "flex", gap: "8px", marginBottom: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.8rem", background: "#f1f5f9", color: "#334155", padding: "3px 10px", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
                    Size: <strong>{item.selectedSize}</strong>
                  </span>
                  <span style={{ fontSize: "0.8rem", background: "#f1f5f9", color: "#334155", padding: "3px 10px", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
                    Color: <strong>{item.selectedColor}</strong>
                  </span>
                </div>

                <p style={{ color: "#2563eb", fontWeight: "700" }}>
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button
                onClick={() => updateQty(item.cartKey, item.qty - 1)}
                style={{ padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e1", cursor: "pointer", background: "white" }}
              >
                <Minus size={16} />
              </button>
              <span style={{ fontWeight: "600", minWidth: "20px", textAlign: "center" }}>{item.qty}</span>
              <button
                onClick={() => updateQty(item.cartKey, item.qty + 1)}
                disabled={item.qty >= item.countInStock}
                style={{ padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e1", cursor: "pointer", background: "white" }}
              >
                <Plus size={16} />
              </button>
              <button
                onClick={() => removeFromCart(item.cartKey)}
                style={{ padding: "6px", color: "#ef4444", background: "none", border: "none", cursor: "pointer", marginLeft: "8px" }}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Box */}
      <div style={{ background: "white", padding: "20px", borderRadius: "12px", maxWidth: "400px", marginLeft: "auto", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.2rem", fontWeight: "700", marginBottom: "15px" }}>
          <span>Total Amount:</span>
          <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>
        <Link
         to={user ? "/checkout" : "/login"}
         state={{ from: "/checkout" }}
         className="add-btn"
         style={{ display: "block", textAlign: "center", textDecoration: "none", padding: "12px" }}
        >
         Proceed to Checkout
        </Link>   
      </div>
    </div>
  );
};

export default CartPage;

import { Link } from "react-router-dom";
import { ShoppingCart, User, Store, LogOut, Package, LayoutDashboard } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        <Store size={24} />
        <span>ShopEase</span>
      </Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/orders" style={styles.link}>
          <Package size={18} />
          <span>Orders</span>
        </Link>
        <Link to="/admin" style={styles.link}>
          <LayoutDashboard size={18} />
          <span>Admin</span>
        </Link>
        <Link to="/cart" style={styles.link}>
          <ShoppingCart size={20} />
          <span>Cart ({totalItems})</span>
        </Link>

        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span style={{ fontSize: "0.95rem", color: "#93c5fd" }}>Hi, {user.name}</span>
            <button
              onClick={logout}
              style={{ display: "flex", alignItems: "center", gap: "5px", background: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        ) : (
          <Link to="/login" style={styles.link}>
            <User size={20} />
            <span>Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#1e293b",
    color: "white",
    flexWrap: "wrap",
    gap: "12px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "white",
    textDecoration: "none",
    fontSize: "1.4rem",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "white",
    textDecoration: "none",
    fontSize: "0.95rem",
  },
};

export default Navbar;

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Lock, Mail, User, Eye, EyeOff, CheckCircle2, XCircle } from "lucide-react";

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login, registerUser, users } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = location.state?.from || "/";

  // Standard email regex (e.g. user@domain.com)
  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value.trim());

  // Password rule checks
  const passwordChecks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };

  const isStrongPassword = Object.values(passwordChecks).every(Boolean);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isRegister && name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address (e.g., name@example.com).");
      return;
    }

    if (!isStrongPassword) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol."
      );
      return;
    }

    if (isRegister) {
      const result = registerUser(name, email, password);
      if (!result.success) {
        setError(result.message);
        return;
      }
    } else {
      const result = login(email, password);
      if (!result.success) {
        setError(result.message);
        return;
      }
    }

    navigate(redirectPath);
  };

  return (
    <div className="container" style={{ display: "flex", justifyContent: "center", paddingTop: "35px" }}>
      <div style={styles.card}>
        <h2 style={{ textAlign: "center", marginBottom: "6px" }}>
          {isRegister ? "Create an Account" : "Welcome Back"}
        </h2>
        <p style={{ textAlign: "center", color: "#64748b", marginBottom: "20px", fontSize: "0.9rem" }}>
          {isRegister
            ? "Register a new user account to shop & track orders"
            : "Sign in with your registered email & strong password"}
        </p>

        {error && (
          <div style={{ background: "#fee2e2", color: "#b91c1c", padding: "10px 12px", borderRadius: "8px", marginBottom: "15px", fontSize: "0.85rem" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "15px" }} noValidate>
          {isRegister && (
            <div>
              <label style={styles.label}>Full Name</label>
              <div style={styles.inputGroup}>
                <User size={18} color="#64748b" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>
          )}

          <div>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputGroup}>
              <Mail size={18} color="#64748b" />
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          <div>
            <label style={styles.label}>Password</label>
            <div style={styles.inputGroup}>
              <Lock size={18} color="#64748b" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="e.g. Store@123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", display: "flex" }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Live Password Strength Checklist */}
            <div style={{ marginTop: "10px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", fontSize: "0.78rem" }}>
              <RuleItem ok={passwordChecks.length} text="Min 8 characters" />
              <RuleItem ok={passwordChecks.upper} text="1 Uppercase (A-Z)" />
              <RuleItem ok={passwordChecks.lower} text="1 Lowercase (a-z)" />
              <RuleItem ok={passwordChecks.number} text="1 Number (0-9)" />
              <RuleItem ok={passwordChecks.symbol} text="1 Symbol (@$!%*?&)" />
            </div>
          </div>

          <button type="submit" className="add-btn" style={{ padding: "12px", fontSize: "1rem", marginTop: "4px" }}>
            {isRegister ? "Create Account & Sign In" : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "18px", fontSize: "0.9rem", color: "#475569" }}>
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
            style={{ color: "#2563eb", fontWeight: "600", cursor: "pointer" }}
          >
            {isRegister ? "Sign In" : "Create Account"}
          </span>
        </p>

        {/* Quick Demo / Saved Accounts Helper */}
        <div style={{ marginTop: "20px", paddingTop: "14px", borderTop: "1px solid #e2e8f0", fontSize: "0.8rem", color: "#64748b" }}>
          <p style={{ fontWeight: "600", marginBottom: "6px", color: "#334155" }}>
            Registered Accounts ({users.length}):
          </p>
          {users.map((u) => (
            <div
              key={u.email}
              onClick={() => {
                setIsRegister(false);
                setEmail(u.email);
                setPassword(u.password);
                setError("");
              }}
              style={{ cursor: "pointer", padding: "4px 0", color: "#2563eb" }}
              title="Click to autofill credentials"
            >
              • {u.name} ({u.email})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const RuleItem = ({ ok, text }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "5px", color: ok ? "#16a34a" : "#64748b" }}>
    {ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
    <span>{text}</span>
  </div>
);

const styles = {
  card: {
    background: "white",
    padding: "28px",
    borderRadius: "16px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    width: "100%",
    maxWidth: "440px",
  },
  label: {
    display: "block",
    fontSize: "0.88rem",
    fontWeight: "600",
    marginBottom: "6px",
    color: "#334155",
  },
  inputGroup: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    padding: "10px 12px",
  },
  input: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "0.95rem",
  },
};

export default LoginPage;

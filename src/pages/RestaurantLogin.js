import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const heroImage =
  "/mnt/data/1cf11e6e-cc8d-454f-b71b-dfcd8930f65b.png";

export default function RestaurantLogin() {
  const { login } = useContext(AuthContext || {});
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8080/auth/login", {
        email,
        password,
      });

      if (res.data?.userId && res.data?.role === "restaurant") {
        if (typeof login === "function")
          login("restaurant", { id: res.data.userId, email });
        navigate("/home");
      } else {
        setError("Invalid restaurant credentials.");
      }
    } catch (err) {
      setError("Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      {/* <header style={styles.navbar}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>F</div>
          <span style={styles.brandText}>FoodConnect</span>
        </div>

        <nav style={styles.navLinks}>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/about" style={styles.navLink}>About</Link>
        </nav>
      </header> */}

      {/* HERO SECTION */}
      <section style={{ ...styles.hero, backgroundImage: `url(${heroImage})` }}>
        <div style={styles.overlay} />

        <div style={styles.heroContent}>
          <div style={styles.centerBlock}>
            <div style={styles.circleIcon}>🍴</div>
            <h1 style={styles.heroTitle}>Donor Login</h1>
            <p style={styles.heroSubtitle}>
              Sign in to post available food
            </p>
          </div>

          <div style={styles.loginCardWrapper}>
            <div style={styles.loginCard}>
              <form onSubmit={handleLogin}>

                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  placeholder="restaurant@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                />

                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                />

                {error && <div style={styles.error}>{error}</div>}

                <button type="submit" style={styles.button} disabled={loading}>
                  {loading ? "Logging in..." : "Sign In"}
                </button>

                <div style={styles.footerText}>
                  Don’t have an account?
                  <Link to="/restaurant-register" style={styles.inlineLink}>
                    &nbsp;Register
                  </Link>
                </div>

              </form>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

/* ===== INTERNAL CSS ===== */

const styles = {
  page: {
    fontFamily: "'Inter', sans-serif",
    color: "#122029",
    minHeight: "100vh",
    background: "#ffffff",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 50px",
    alignItems: "center",
    borderBottom: "1px solid rgba(0,0,0,0.05)",
  },

  brand: { display: "flex", alignItems: "center", gap: "12px" },

  brandIcon: {
    width: "44px",
    height: "44px",
    background: "#0f766e",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "20px",
    fontWeight: "800",
  },

  brandText: { fontSize: "18px", fontWeight: "700" },

  navLinks: { display: "flex", gap: "22px" },

  navLink: {
    textDecoration: "none",
    fontWeight: "600",
    color: "#556770",
    fontSize: "16px",
  },

  hero: {
    position: "relative",
    minHeight: "530px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(255,255,255,0.85)",
  },

  heroContent: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "1fr 420px",
    width: "100%",
    maxWidth: "1200px",
    alignItems: "center",
    gap: "30px",
  },

  centerBlock: {
    textAlign: "center",
    paddingTop: "20px",
  },

  circleIcon: {
    width: "85px",
    height: "85px",
    borderRadius: "50%",
    background: "#0f766e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "36px",
    margin: "0 auto 15px auto",
    boxShadow: "0 8px 20px rgba(15,118,110,0.12)",
  },

  heroTitle: {
    margin: 0,
    fontSize: "36px",
    fontWeight: "800",
    color: "#0f1724",
  },

  heroSubtitle: {
    marginTop: "8px",
    color: "#6b7b80",
    fontSize: "16px",
  },

  loginCardWrapper: {
    display: "flex",
    justifyContent: "center",
  },

  loginCard: {
    width: "420px",
    background: "#ffffff",
    borderRadius: "14px",
    padding: "28px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
  },

  label: {
    fontWeight: "700",
    marginBottom: "6px",
    fontSize: "14px",
    display: "block",
  },

  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "8px",
    border: "1px solid rgba(0,0,0,0.15)",
    marginBottom: "14px",
    fontSize: "15px",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "8px",
    background: "#0f766e",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "700",
    border: "none",
    marginTop: "10px",
    cursor: "pointer",
  },

  error: {
    background: "rgba(255,0,0,0.1)",
    color: "#d60000",
    padding: "8px",
    borderRadius: "6px",
    marginBottom: "10px",
    fontSize: "14px",
  },

  footerText: {
    marginTop: "12px",
    fontSize: "14px",
    color: "#6b7b80",
  },

  inlineLink: {
    textDecoration: "none",
    color: "#0f766e",
    fontWeight: "700",
  },
};
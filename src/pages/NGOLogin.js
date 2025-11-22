// NGOLogin.jsx
import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

/*
  Design-only + functional login component for NGO.
  - All styles are internal (in `styles` below).
  - Uses uploaded image at: /mnt/data/c75135f4-f47e-410c-8a21-593de2a9587a.png
  - Keeps your original logic (POST to /auth/login).
  - Matches the uploaded screenshot: centered heading with orange circular icon and
    right-side rounded login card with orange CTA.
*/

const heroImage = "/mnt/data/c75135f4-f47e-410c-8a21-593de2a9587a.png";

export default function NGOLogin() {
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
      const res = await axios.post("http://localhost:8080/auth/login", { email, password });

      if (res.data?.userId && res.data?.role === "ngo") {
        if (typeof login === "function") login("ngo", { id: res.data.userId, email });
        navigate("/home");
      } else {
        setError("Invalid email or password for NGO");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Top navigation */}
      {/* <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>F</div>
          <div style={styles.brandText}>FoodConnect</div>
        </div>

        <nav style={styles.topNav}>
          <Link to="/" style={styles.topNavLink}>Home</Link>
          <Link to="/about" style={styles.topNavLink}>About</Link>
        </nav>
      </header> */}

      {/* Hero area */}
      <main style={{ ...styles.hero, backgroundImage: `url(${heroImage})` }}>
        <div style={styles.heroOverlay} />

        <div style={styles.heroInner}>
          {/* Icon + heading (centered column) */}
          <div style={styles.centerCol}>
            <div style={styles.orangeCircle}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 12c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z" fill="#fff"/>
                <path d="M4 20c0-2.761 3.582-5 8-5s8 2.239 8 5v1H4v-1z" fill="#fff"/>
              </svg>
            </div>

            <h1 style={styles.title}>NGO Login</h1>
            <p style={styles.subtitle}>Sign in to claim available food</p>
          </div>

          {/* Right: login card */}
          <aside style={styles.cardCol}>
            <div style={styles.card}>
              <form onSubmit={handleLogin} style={styles.form}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  placeholder="ngo@example.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  required
                />

                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  required
                />

                {error && <div style={styles.error}>{error}</div>}

                <button type="submit" style={styles.button} disabled={loading}>
                  {loading ? "Logging in..." : "Sign In"}
                </button>

                <div style={styles.linksRow}>
                  <div style={styles.smText}>
                    Don't have an account?{" "}
                    <Link to="/ngo-register" style={styles.link}>Register here</Link>
                  </div>
                </div>

                <div style={{ ...styles.linksRow, marginTop: 8 }}>
                  <div style={styles.smText}>
                    Are you a restaurant?{" "}
                    <Link to="/restaurant-login" style={styles.link}>Restaurant Login</Link>
                  </div>
                </div>
              </form>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

/* ===== INTERNAL STYLES ===== */
const styles = {
  page: {
    fontFamily: "'Inter', Arial, sans-serif",
    color: "#0f1724",
    minHeight: "100vh",
    background: "#fff"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 48px",
    borderBottom: "1px solid rgba(15,118,110,0.06)"
  },

  brand: { display: "flex", alignItems: "center", gap: 12 },
  brandIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    background: "linear-gradient(180deg,#159e8f,#0f766e)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: 20
  },
  brandText: { fontSize: 18, fontWeight: 700 },

  topNav: { display: "flex", gap: 18, alignItems: "center" },
  topNavLink: { textDecoration: "none", color: "#556770", fontWeight: 600 },

  hero: {
    position: "relative",
    minHeight: 520,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },

  heroOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(180deg, rgba(255,250,240,0.96), rgba(255,255,255,0.9))",
    pointerEvents: "none"
  },

  heroInner: {
    position: "relative",
    width: "100%",
    maxWidth: 1100,
    display: "grid",
    gridTemplateColumns: "1fr 540px",
    gap: 28,
    alignItems: "start"
  },

  centerCol: {
    gridColumn: "1 / 2",
    textAlign: "center",
    paddingTop: 10
  },

  orangeCircle: {
    width: 72,
    height: 72,
    borderRadius: "999px",
    background: "#0f766e",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 14px auto",
    boxShadow: "0 8px 20px rgba(216,138,0,0.12)",
    color: "#fff"
  },

  title: {
    margin: 0,
    fontSize: 36,
    fontWeight: 800,
    color: "#0f1724"
  },

  subtitle: {
    marginTop: 10,
    color: "#6b7b80",
    fontSize: 16
  },

  cardCol: { gridColumn: "2 / 3", display: "flex", justifyContent: "center" },

  card: {
    width: 540,
    background: "#fff",
    borderRadius: 12,
    padding: 28,
    boxShadow: "0 12px 36px rgba(17,36,45,0.06)",
    border: "1px solid rgba(10,10,10,0.03)"
  },

  form: {
    display: "flex",
    flexDirection: "column"
  },

  label: {
    fontSize: 14,
    fontWeight: 700,
    color: "#0f1724",
    marginBottom: 8
  },

  input: {
    padding: "12px 14px",
    borderRadius: 8,
    border: "1px solid rgba(10,10,10,0.06)",
    fontSize: 15,
    marginBottom: 16,
    outline: "none",
    boxSizing: "border-box"
  },

  error: {
    background: "rgba(255, 0, 0, 0.06)",
    color: "#b00020",
    padding: "10px 12px",
    borderRadius: 8,
    marginBottom: 12
  },

  button: {
    padding: "14px 18px",
    borderRadius: 8,
    background:"#0f766e",
    color: "#fff",
    fontWeight: 700,
    fontSize: 16,
    border: "none",
    cursor: "pointer",
    boxShadow: "0 8px 18px rgba(184,90,6,0.12)",
    marginTop: 4
  },

  linksRow: {
    marginTop: 16,
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  smText: { color: "#6b7b80", fontSize: 14 },

  link: {
    color: "#0f766e",
    fontWeight: 700,
    textDecoration: "none"
  }
};
// RestaurantRegister.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

/*
  Design-only version that matches the uploaded screenshot.
  - All styles are internal (in `styles` below).
  - Uses the uploaded image as a subtle hero/background decoration.
  - Keeps your existing registration logic (POST to /auth/register).
  - Replace the image path if you move the asset; current path comes from your upload.
*/
const designImage = "/mnt/data/FireShot Capture 009 - Emergent - Fullstack App - [meals-bridge-1.preview.emergentagent.com].png";

export default function RestaurantRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "restaurant",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8080/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      });
      setMessage(res.data?.message || "Registered successfully.");
      setTimeout(() => navigate("/restaurant-login"), 1200);
    } catch (err) {
      setMessage("Registration failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* top nav */}
      {/* <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>F</div>
          <div style={styles.brandText}>FoodConnect</div>
        </div>
        <nav style={styles.topNav}>
          <Link to="/" style={styles.topNavLink}>Home</Link>
          <Link to="/about" style={styles.topNavLink}>About</Link>
          <div style={{display:'flex', gap:8}}>
            <Link to="/restaurant-login" style={styles.smallBtn}>Restaurant</Link>
            <Link to="/ngo-register" style={styles.smallBtnAlt}>NGO</Link>
          </div>
        </nav>
      </header> */}

      {/* hero area with centered card */}
      <main style={{ ...styles.hero, backgroundImage: `url(${designImage})` }}>
        <div style={styles.heroOverlay} />

        <div style={styles.heroInner}>
          <div style={styles.iconWrap}>
            <div style={styles.iconCircle}>👤+</div>
          </div>

          <div style={styles.titleWrap}>
            <h1 style={styles.heading}>Create Account</h1>
            <p style={styles.sub}>Join FoodConnect today</p>
          </div>

          <div style={styles.cardWrap}>
            <form style={styles.form} onSubmit={handleSubmit} autoComplete="on">
              <label style={styles.label}>Full Name / Organization Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                style={styles.input}
                required
              />

              <label style={styles.label}>Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                style={styles.input}
                required
              />

              <label style={styles.label}>Password</label>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                style={styles.input}
                required
                minLength={6}
              />

              <label style={styles.label}>Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                style={styles.input}
                required
              />

              <label style={styles.label}>I am a</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                style={styles.select}
              >
                <option value="restaurant">Restaurant</option>
                <option value="ngo">NGO</option>
              </select>

              {message && <div style={styles.message}>{message}</div>}

              <button type="submit" style={styles.cta} disabled={loading}>
                {loading ? "Creating..." : "Create Account"}
              </button>

              <div style={styles.bottomText}>
                Already have an account? <Link to="/restaurant-login" style={styles.signInLink}>Sign in</Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* footer */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div>
            <div style={styles.brandSmall}>FoodConnect</div>
            <p style={styles.footerNote}>Connecting restaurants with NGOs to redistribute surplus food and fight hunger.</p>
          </div>

          <div>
            <h4 style={styles.footerHeading}>Quick Links</h4>
            <div style={styles.footerLinks}>
              <Link to="/" style={styles.footerLink}>Home</Link>
              <Link to="/about" style={styles.footerLink}>About Us</Link>
              <Link to="/for-restaurants" style={styles.footerLink}>For Restaurants</Link>
              <Link to="/for-ngos" style={styles.footerLink}>For NGOs</Link>
            </div>
          </div>

          <div>
            <h4 style={styles.footerHeading}>Contact Us</h4>
            <div style={styles.footerContact}>
              <div style={styles.smallText}>Email: contact@foodconnect.org</div>
              <div style={styles.smallText}>Phone: +1 (555) 123-4567</div>
              <div style={styles.smallText}>Address: 123 Main St, City, State</div>
            </div>
          </div>
        </div>

        <div style={styles.footerBottom}>Made with ❤️ for a better tomorrow</div>
      </footer>
    </div>
  );
}

/* ===== INTERNAL STYLES ===== */
const styles = {
  page: {
    fontFamily: "'Inter', Arial, sans-serif",
    color: "#0f1724",
    background: "#fff",
    minHeight: "100vh",
  },

  /* header */
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 48px",
    borderBottom: "1px solid rgba(15,118,110,0.06)",
  },
  brand: { display: "flex", alignItems: "center", gap: 12 },
  brandIcon: {
    width: 44, height: 44, borderRadius: 10, background: "#0f766e", color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800,
  },
  brandText: { fontSize: 18, fontWeight: 700 },
  topNav: { display: "flex", gap: 18, alignItems: "center" },
  topNavLink: { textDecoration: "none", color: "#556770", fontWeight: 600 },
  smallBtn: {
    padding: "6px 12px", borderRadius: 8, background: "#fff", color: "#0f1724",
    border: "1px solid rgba(15,118,110,0.12)", textDecoration: "none", fontWeight: 700
  },
  smallBtnAlt: {
    padding: "6px 10px", borderRadius: 8, background: "#0f766e", color: "#fff",
    textDecoration: "none", fontWeight: 700
  },

  /* hero */
  hero: {
    position: "relative",
    minHeight: 640,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "56px 20px",
  },
  heroOverlay: {
    position: "absolute", inset: 0,
    background: "linear-gradient(180deg, rgba(249,250,251,0.96), rgba(255,255,255,0.96))",
    pointerEvents: "none"
  },

  heroInner: {
    position: "relative",
    width: "100%",
    maxWidth: 920,
    display: "grid",
    gridTemplateColumns: "1fr 460px",
    gap: 28,
    alignItems: "start",
  },

  iconWrap: { gridColumn: "1 / 2", display: "flex", justifyContent: "center" },
  iconCircle: {
    width: 80, height: 80, borderRadius: 999, background: "linear-gradient(180deg,#2fb391,#f59e0b)",
    display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
    fontSize: 28
  },

  circle: { width: 72, height: 72, borderRadius: "999px", background: "#0f766e" },

  titleWrap: { gridColumn: "1 / 2", textAlign: "center", paddingTop: 8 },
  heading: { margin: 0, fontSize: 32, fontWeight: 800, color: "#0f1724" },
  sub: { marginTop: 8, color: "#6b7b80" },

  cardWrap: { gridColumn: "2 / 3", display: "flex", justifyContent: "center" },

  card: { width: "100%", maxWidth: 460, borderRadius: 12, padding: 28 },

  /* Form / card */
  form: {
    width: "100%",
    background: "#fff",
    borderRadius: 10,
    padding: 18,
    boxShadow: "0 10px 30px rgba(17,36,45,0.06)",
    border: "1px solid rgba(10,10,10,0.03)"
  },

  label: { display: "block", fontWeight: 700, marginBottom: 8, fontSize: 13, color: "#0f1724" },

  input: {
    width: "100%", padding: "12px 14px", borderRadius: 8, border: "1px solid rgba(10,10,10,0.06)",
    marginBottom: 14, fontSize: 14, outline: "none", boxSizing: "border-box"
  },

  select: {
    width: "100%", padding: "12px 14px", borderRadius: 8, border: "1px solid rgba(10,10,10,0.06)",
    marginBottom: 14, fontSize: 14, background: "#fff"
  },

  cta: {
    width: "100%", padding: "12px 14px", borderRadius: 8, background: "#0f766e",
    color: "#fff", border: "none", fontWeight: 700, fontSize: 15, cursor: "pointer"
  },

  message: {
    marginBottom: 10, padding: "10px 12px", borderRadius: 8, background: "rgba(47,179,145,0.08)",
    color: "#0f766e", fontSize: 14
  },

  bottomText: { marginTop: 12, fontSize: 14, textAlign: "center", color: "#6b7b80" },
  signInLink: { color: "#0f766e", fontWeight: 700, textDecoration: "none" },

  /* footer */
  footer: {
    marginTop: 40, background: "#0f1724", color: "#cbd5dd", padding: "36px 48px", borderRadius: 8
  },
  footerInner: { display: "flex", justifyContent: "space-between", gap: 20 },
  brandSmall: { color: "#2fb391", fontWeight: 800, marginBottom: 8 },
  footerNote: { color: "#98a4aa", maxWidth: 300, fontSize: 14 },
  footerHeading: { color: "#fff", fontWeight: 800, marginBottom: 8 },
  footerLinks: { display: "flex", flexDirection: "column", gap: 6 },
  footerLink: { color: "#9aa6ad", textDecoration: "none", fontSize: 14 },
  footerContact: { fontSize: 14, color: "#9aa6ad" },
  smallText: { marginBottom: 6 },

  footerBottom: { textAlign: "center", paddingTop: 18, color: "#88949a" },

  /* helpers */
  iconCircleSmall: { width: 56, height: 56, borderRadius: 999, background: "#0f766e", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }
};
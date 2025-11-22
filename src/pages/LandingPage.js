import React from "react";
import { Link } from "react-router-dom";
import { FaUtensils, FaHandsHelping, FaTruck } from "react-icons/fa";
import foodImage from "./fooddonor.jpg";


// Your uploaded hero image path
const designImage =  foodImage;

export default function LandingPage() {
  return (
    <div style={styles.page}>
      {/* NAVBAR */}
      {/* <header style={styles.nav}>
        <div style={styles.logo}>FoodConnect</div>
        <nav style={styles.navLinks}>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/available-food" style={styles.navLink}>Available Food</Link>
          <Link to="/claims" style={styles.navLink}>My Claims</Link>
          <Link to="/about" style={styles.navLink}>About</Link>
        </nav>
      </header> */}

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay} />

        <div style={styles.heroContent}>
          <h1 style={styles.title}>
            Connecting <span style={styles.titleAccent}>Food</span> with{" "}
            <span style={styles.titleAccentAlt}>Purpose</span>
          </h1>

          <p style={styles.subtitle}>
            Join FoodConnect to redistribute surplus food from restaurants to NGOs.
            Together, we can fight hunger and reduce food waste.
          </p>

          <div style={styles.heroButtons}>
            <Link to="/restaurant-login" style={{ ...styles.cta, ...styles.ctaPrimary }}>
              Donors Login
            </Link>
            <Link to="/ngo-login" style={{ ...styles.cta, ...styles.ctaOutline }}>
              NGOs Login
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <p style={styles.sectionSubtitle}>Simple steps to make a difference</p>

        <div style={styles.cardsRow}>
          <div style={styles.infoCard}>
            <div style={styles.iconWrap}>
              <FaUtensils size={28} />
            </div>
            <h3 style={styles.cardHeading}>1. Restaurants Post</h3>
            <p style={styles.cardText}>
              Restaurants post available surplus food with details like quantity, pickup time,
              and location.
            </p>
          </div>

          <div style={styles.infoCard}>
            <div style={{ ...styles.iconWrap, background: "#fff6e6" }}>
              <FaHandsHelping size={28} />
            </div>
            <h3 style={styles.cardHeading}>2. NGOs Browse</h3>
            <p style={styles.cardText}>
              NGOs browse food posts and claim items matching their needs and capacity.
            </p>
          </div>

          <div style={styles.infoCard}>
            <div style={{ ...styles.iconWrap, background: "#e8fff6" }}>
              <FaTruck size={28} />
            </div>
            <h3 style={styles.cardHeading}>3. Make Impact</h3>
            <p style={styles.cardText}>
              Food reaches those in need — reducing waste and feeding communities.
            </p>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section style={styles.statsBand}>
        <div style={styles.stat}>
          10,000+ <div style={styles.statLabel}>Meals Donated</div>
        </div>
        <div style={styles.stat}>
          500+ <div style={styles.statLabel}>Active Partners</div>
        </div>
        <div style={styles.stat}>
          50+ <div style={styles.statLabel}>Cities Served</div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={styles.sectionWhite}>
        <h2 style={styles.sectionTitle}>Ready to Make a Difference?</h2>
        <p style={styles.sectionSubtitle}>
          Join our community and help end food waste while feeding those in need.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 24 }}>
          <Link to="/restaurant-register" style={{ ...styles.cta, ...styles.ctaPrimary }}>
            Register as Donor
          </Link>
          <Link to="/ngo-register" style={{ ...styles.cta, ...styles.ctaPrimary }}>
            Register as NGO
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div>
            <div style={styles.logoSmall}>FoodConnect</div>
            <p style={{ marginTop: 8, color: "#bfc7cb" }}>
              Connecting restaurants with NGOs to redistribute surplus food.
            </p>
          </div>

          <div>
            <h4 style={styles.footerHeading}>Quick Links</h4>
            <p style={styles.footerLink}>Home</p>
            <p style={styles.footerLink}>About Us</p>
            <p style={styles.footerLink}>For Restaurants</p>
            <p style={styles.footerLink}>For NGOs</p>
          </div>

          <div>
            <h4 style={styles.footerHeading}>Contact Us</h4>
            <p style={styles.footerLink}>contact@foodconnect.org</p>
            <p style={styles.footerLink}>+1 (555) 123-4567</p>
            <p style={styles.footerLink}>123 Main St, City, State</p>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, color: "#88949a" }}>
          Made with ❤️ for a better tomorrow
        </div>
      </footer>
    </div>
  );
}

/* =======================
   ALL STYLES (FULL BLOCK)
   ======================= */
const styles = {
  page: {
    fontFamily: "'Inter', Arial, sans-serif",
    color: "#122029",
    background: "#f7f9fa",
    minHeight: "100vh",
  },

  /* NAVBAR */
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 40px",
  },
  logo: { fontWeight: 800, color: "#0f766e", fontSize: 18 },
  navLinks: { display: "flex", gap: 20 },
  navLink: {
    textDecoration: "none",
    color: "#556770",
    fontWeight: 600,
  },

  /* HERO */
  hero: {
    position: "relative",
    height: 450,
    display: "flex",
    justifyContent: "center", // CENTERED
    alignItems: "center", // CENTERED
    margin: "24px 40px",
    borderRadius: 12,
    overflow: "hidden",
    backgroundImage: `url(${designImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },

  heroOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(19,83,78,0.75) 0%, rgba(14,115,130,0.25) 50%, rgba(255,255,255,0.15) 100%)",
  },

  heroContent: {
    position: "relative",
    zIndex: 2,
    maxWidth: 900,
    textAlign: "center", // CENTERED
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center", // CENTERED
  },

  title: {
    fontSize: 48,
    lineHeight: 1.1,
    margin: 0,
    fontWeight: 900,
  },
  titleAccent: { color: "#2fb391" },
  titleAccentAlt: { color: "#f59e0b" },

  subtitle: {
    marginTop: 16,
    maxWidth: 650,
    fontSize: 18,
    color: "rgba(255,255,255,0.92)",
  },

  heroButtons: {
    marginTop: 26,
    display: "flex",
    gap: 16,
  },

  cta: {
    padding: "12px 22px",
    borderRadius: 28,
    fontWeight: 700,
    textDecoration: "none",
    display: "inline-block",
  },
  ctaPrimary: { background: "#0f766e", color: "#fff" },
  ctaOutline: { border: "2px solid #fff", color: "#fff" },

  /* HOW IT WORKS */
  section: { padding: "56px 40px", textAlign: "center" },
  sectionWhite: { padding: "56px 40px", textAlign: "center", background: "#fff" },
  sectionTitle: { fontSize: 28, fontWeight: 800, margin: 0 },
  sectionSubtitle: { marginTop: 12, color: "#64707a" },

  cardsRow: {
    display: "flex",
    justifyContent: "center",
    gap: 24,
    marginTop: 32,
    flexWrap: "wrap",
  },

  infoCard: {
    width: 320,
    background: "#fff",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 8px 30px rgba(17,36,45,0.06)",
  },

  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    background: "#e6f7f1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  cardHeading: { fontWeight: 800, margin: 0, fontSize: 16 },
  cardText: { marginTop: 8, color: "#6b7b80", fontSize: 14 },

  /* STATS */
  statsBand: {
    display: "flex",
    justifyContent: "space-around",
    padding: "28px 40px",
    background: "linear-gradient(90deg,#0f766e,#0aa6a0)",
    color: "#fff",
    borderRadius: 8,
    margin: "24px 40px",
  },

  stat: { fontSize: 24, fontWeight: 900, textAlign: "center" },
  statLabel: { fontSize: 12, opacity: 0.9 },

  /* FOOTER */
  footer: {
    marginTop: 40,
    background: "#0f1724",
    color: "#cbd5dd",
    padding: "36px 40px",
    borderRadius: 6,
  },
  footerInner: { display: "flex", justifyContent: "space-between", gap: 20 },
  logoSmall: { fontWeight: 800, color: "#2fb391" },
  footerHeading: { color: "#fff", fontWeight: 800 },
  footerLink: { color: "#9aa6ad", marginTop: 8 },
};
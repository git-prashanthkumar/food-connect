import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaUtensils } from "react-icons/fa";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // redirect to landing page
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logoContainer}>
        <FaUtensils size={35} color="white" style={{ marginRight: "10px" }} />
        <Link style={styles.logo} to="/">FoodConnect</Link>
      </div>

      <div style={styles.linksContainer}>
        {!user && (
          <>
            <Link style={styles.link} to="/restaurant-login">Restaurant Login</Link>
            <Link style={styles.link} to="/ngo-login">NGO Login</Link>
          </>
        )}

        {user && user.role.toUpperCase() === "RESTAURANT" && (
          <>
            <Link style={styles.link} to="/add-food">Add Food</Link>
            <Link style={styles.link} to="/available-food">Available Food</Link>
            <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
          </>
        )}

        {user && user.role.toUpperCase() === "NGO" && (
          <>
            <Link style={styles.link} to="/ngo-home">Available Food</Link>
            <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: 'linear-gradient(90deg,#0f766e,#0aa6a0)', // vibrant red
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    color: "white",
    fontSize: "1.8rem",
    fontWeight: "bold",
    textDecoration: "none",
  },
  linksContainer: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "1.1rem",
    transition: "color 0.2s",
  },
  logoutBtn: {
    background: "white",
    color: "#ff6b6b",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "1rem",
    transition: "all 0.3s",
  },
};

export default Navbar;

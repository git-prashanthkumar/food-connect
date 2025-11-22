import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Home() {
  const { user } = useContext(AuthContext); // logged-in user
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFood = async () => {
      try {
        let url = "http://localhost:8080/food/available";

        // send ngoId only if logged in as NGO
        if (user && user.role.toLowerCase() === "ngo") {
          url += `?ngoId=${user.id}`;
        }

        const res = await axios.get(url);
        setFoods(res.data);
      } catch (err) {
        console.log(err);
        setError("Failed to load available food");
      } finally {
        setLoading(false);
      }
    };

    loadFood();
  }, [user]);

  return (
    <div style={styles.container}>
      {!user && (
        <div>
          <h1>Welcome to FoodConnect</h1>
          <p>Connecting leftover food from restaurants with NGOs that need it.</p>
        </div>
      )}

      {user && user.role.toLowerCase() === "restaurant" && (
        <Link to="/add-food" style={styles.actionBtn}>Add Food</Link>
      )}

      <h2 style={{ marginTop: "30px" }}>Available Food</h2>
      {loading ? (
        <p>Loading food...</p>
      ) : error ? (
        <p>{error}</p>
      ) : foods.length === 0 ? (
        <p style={{ color: "gray" }}>No food available right now 🍽️</p>
      ) : (
        <div style={styles.foodGrid}>
          {foods.map((food) => (
            <div key={food.id} style={styles.foodCard}>
              <h3>{food.title}</h3>
              <p><strong>Description:</strong> {food.description}</p>
              <p><strong>Status:</strong> {food.status}</p>
              <p><strong>Restaurant ID:</strong> {food.restaurantId}</p>

              {/* Claim button for NGO */}
              {user && user.role.toLowerCase() === "ngo" && food.status === "available" && (
                <button
                  style={styles.claimBtn}
                  onClick={() => alert(`Claiming food: ${food.title}`)}
                >
                  Claim
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;

const styles = {
  container: { textAlign: "center", padding: "30px" },
  actionBtn: { display: "inline-block", marginTop: "15px", background: "#FF9F45", padding: "10px 20px", color: "white", fontWeight: "bold", borderRadius: "10px", textDecoration: "none" },
  foodGrid: { marginTop: "20px", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px" },
  foodCard: { border: "1px solid #ddd", padding: "15px", borderRadius: "12px", width: "240px", background: "white", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", position: "relative" },
  claimBtn: { marginTop: "10px", background: "#45B39D", color: "white", padding: "8px 12px", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
};

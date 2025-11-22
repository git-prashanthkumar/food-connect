import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function NGOHome() {
  const { user } = useContext(AuthContext); // logged-in NGO
  const [foodList, setFoodList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.role.toLowerCase() !== "ngo") {
      setError("Please login as NGO to view available food.");
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:8080/food/available")
      .then((res) => {
        setFoodList(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load available food.");
        setLoading(false);
      });
  }, [user]);

  const handleClaim = async (foodId) => {
    try {
      await axios.post(
        `http://localhost:8080/claim/food?foodPostId=${foodId}&ngoId=${user.id}`
      );

      // Update status locally
      setFoodList((prev) =>
        prev.map((f) =>
          f.id === foodId ? { ...f, status: "CLAIMED" } : f
        )
      );

      alert("Food claimed successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message||"Failed to claim food. It might have been claimed already.");
    }
  };

  if (loading) return <h3>Loading available food...</h3>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Food for Pickup</h2>
      {foodList.length === 0 && <p>No food available right now.</p>}

      {foodList.map((f) => (
        <div
          key={f.id}
          style={{
            background: "#f8f8f8",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{f.title}</h3>
          <p><strong>Description:</strong> {f.description}</p>
          <p><strong>Restaurant ID:</strong> {f.restaurantId}</p>
          <p><strong>Status:</strong> {f.status}</p>

          {user && user.role.toUpperCase() === "NGO" && f.status.toUpperCase() === "AVAILABLE" ? (
    <button onClick={() => handleClaim(f.id)}>Claim</button>
) : (
    <span>Already Claimed</span>
)}

        </div>
      ))}
    </div>
  );
}

export default NGOHome;

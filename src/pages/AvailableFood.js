import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function AvailableFood() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Get NGO ID from localStorage
  const ngoId = localStorage.getItem("ngoId");

  useEffect(() => {
    if (!ngoId) {
      setError("NGO not logged in.");
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:8080/food/available?ngoId=${ngoId}`)
      .then((res) => {
        setFoods(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load available food");
        setLoading(false);
      });
  }, [ngoId]);

  // Function to claim food
  const claimFood = async (foodId) => {
    try {
      const res = await axios.post(
        `http://localhost:8080/claim/food?foodPostId=${foodId}&ngoId=${ngoId}`
      );
      setMessage(`Food "${res.data.foodPostId}" claimed successfully!`);
    } catch (err) {
      console.error(err);
      setMessage("Failed to claim food.");
    }
  };

  if (loading) return <h3 className="loading">Loading...</h3>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="food-container">
      <h2 className="title">Available Food</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}

      {foods.length === 0 ? (
        <p className="no-food">No food available right now.</p>
      ) : (
        foods.map((f) => (
          <div key={f.id} className="food-card">
            <h3 className="food-name">{f.title}</h3>
            <p><strong>Description:</strong> {f.description}</p>
            <p><strong>Status:</strong> {f.status}</p>
            <p><strong>Restaurant ID:</strong> {f.restaurantId}</p>
            <button onClick={() => claimFood(f.id)}>Claim Food</button>
          </div>
        ))
      )}
    </div>
  );
}

export default AvailableFood;

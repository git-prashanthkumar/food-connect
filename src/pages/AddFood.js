import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function AddFood() {
  const { user } = useContext(AuthContext); // get logged-in user
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleAddFood = async (e) => {
    e.preventDefault();

    if (!user || user.role.toLowerCase() !== "restaurant") {
      setMessage("Restaurant not logged in.");
      return;
    }

    try {
      await axios.post("http://localhost:8080/food/add", {
        title,
        description,
        status: "Available",
        restaurantId: user.id,
      });

      setMessage("Food added successfully!");
      setTitle("");
      setDescription("");
    } catch (err) {
      setMessage("Failed to add food.");
    }
  };

  return (
    <div className="form-box">
      <h2>Add Food</h2>

      <form onSubmit={handleAddFood}>
        <input
          type="text"
          placeholder="Food Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ marginTop: "10px", padding: "10px", width: "100%", height: "80px" }}
        />
        {message && <p style={{ color: message.includes("successfully") ? "green" : "red" }}>{message}</p>}
        <button type="submit" style={{ marginTop: "15px" }}>Add Food</button>
      </form>
    </div>
  );
}

export default AddFood;

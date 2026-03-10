import React, { useState } from "react";
import axios from "axios";

function CategoryForm({ onCategoryAdded }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) {
      setMessage("Please enter category name");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/categories", { name });
      setMessage("Category added successfully!");
      setName("");
      onCategoryAdded(res.data.category);
    } catch (err) {
      setMessage("Error adding category");
    }
  };

  return (
    <div style={styles.box}>
      <h3>Add Category</h3>
      <form onSubmit={handleSubmit}>
        <input
          style={styles.input}
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <button style={styles.btn} type="submit">
          Add Category
        </button>
      </form>
      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
}

const styles = {
  box: {
    border: "1px solid #ccc",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "8px",
    backgroundColor: "#fff",
  },
  input: {
    padding: "8px",
    width: "100%",
    marginBottom: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  btn: {
    padding: "8px 16px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default CategoryForm;

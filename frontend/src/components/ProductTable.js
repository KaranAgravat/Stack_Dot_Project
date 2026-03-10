import React from "react";
import axios from "axios";

function ProductTable({ products, onProductDeleted }) {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      onProductDeleted(id);
    } catch (err) {
      alert("Error deleting product");
    }
  };

  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.thead}>
          <th style={styles.th}>#</th>
          <th style={styles.th}>Product Name</th>
          <th style={styles.th}>Price</th>
          <th style={styles.th}>Category</th>
          <th style={styles.th}>Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product, index) => (
          <tr key={product.id} style={styles.tr}>
            <td style={styles.td}>{index + 1}</td>
            <td style={styles.td}>{product.name}</td>
            <td style={styles.td}>Rs. {product.price}</td>
            <td style={styles.td}>{product.categoryName}</td>
            <td style={styles.td}>
              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(product.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
  thead: {
    backgroundColor: "#007bff",
    color: "#fff",
  },
  th: {
    padding: "10px",
    textAlign: "left",
    border: "1px solid #ddd",
  },
  tr: {
    backgroundColor: "#fff",
  },
  td: {
    padding: "10px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  deleteBtn: {
    padding: "5px 12px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
  },
};

export default ProductTable;

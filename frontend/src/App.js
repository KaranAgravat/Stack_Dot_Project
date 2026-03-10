import React, { useState, useEffect } from "react";
import axios from "axios";
import CategoryForm from "./components/CategoryForm";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/categories").then((res) => {
      setCategories(res.data);
    });

    axios.get("http://localhost:5000/api/products").then((res) => {
      setProducts(res.data);
    });
  }, []);

  const handleCategoryAdded = (category) => {
    setCategories([...categories, category]);
  };

  const handleProductAdded = (product) => {
    setProducts([...products, product]);
  };

  const handleProductDeleted = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Product and Category Management</h1>

      <div style={styles.row}>
        <div style={styles.col}>
          <CategoryForm onCategoryAdded={handleCategoryAdded} />
        </div>
        <div style={styles.col}>
          <ProductForm
            categories={categories}
            onProductAdded={handleProductAdded}
          />
        </div>
      </div>

      <div>
        <h2>All Products ({products.length})</h2>
        <ProductTable
          products={products}
          onProductDeleted={handleProductDeleted}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    color: "#333",
    marginBottom: "30px",
  },
  row: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
  },
  col: {
    flex: 1,
  },
};

export default App;

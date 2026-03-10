const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let categories = [];
let products = [];
let categoryId = 1;
let productId = 1;

// ---- CATEGORY ROUTES ----


app.post("/api/categories", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Category name is required" });
  }

  const category = {
    id: categoryId++,
    name: name,
  };

  categories.push(category);
  res.status(201).json({ message: "Category added", category });
});


app.get("/api/categories", (req, res) => {
  res.json(categories);
});


app.post("/api/products", (req, res) => {
  const { name, price, categoryId } = req.body;

  if (!name || !price || !categoryId) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const category = categories.find((c) => c.id === parseInt(categoryId));
  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  const product = {
    id: productId++,
    name: name,
    price: price,
    categoryId: category.id,
    categoryName: category.name,
  };

  products.push(product);
  res.status(201).json({ message: "Product added", product });
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.delete("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(index, 1);
  res.json({ message: "Product deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

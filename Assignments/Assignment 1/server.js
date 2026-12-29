const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory product store
let products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    quantity: 25,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 2499,
    quantity: 12,
  },
  {
    id: 3,
    name: "Notebook A5",
    category: "Stationery",
    price: 120,
    quantity: 60,
  },
];

let nextId = 4;

// Helper to validate numeric IDs
function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// 1. GET /products - Display All Products
app.get("/products", (req, res) => {
  res.status(200).json({
    count: products.length,
    data: products,
  });
});

// 2. GET /products/category/:category - Filter Products by Category
// NOTE: Registered BEFORE /products/:id so "category" is not treated as an :id
app.get("/products/category/:category", (req, res) => {
  const categoryParam = req.params.category.trim().toLowerCase();
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === categoryParam
  );

  if (filtered.length === 0) {
    return res.status(404).json({
      error: `No products found for category '${req.params.category}'.`,
    });
  }

  res.status(200).json({
    category: req.params.category,
    count: filtered.length,
    data: filtered,
  });
});

// 3. GET /products/:id - Display a Particular Product
app.get("/products/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: `Invalid product ID '${req.params.id}'. ID must be a positive integer.`,
    });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({
      error: `Product with ID ${id} not found.`,
    });
  }

  res.status(200).json({ data: product });
});

// 4. POST /products - Add a New Product
app.post("/products", (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof price !== "number" ||
    Number.isNaN(price) ||
    price < 0 ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    return res.status(400).json({
      error:
        "Invalid product payload. Required: name (string), category (string), price (non-negative number), quantity (non-negative integer).",
    });
  }

  const newProduct = {
    id: nextId++,
    name: name.trim(),
    category: category.trim(),
    price,
    quantity,
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created successfully.",
    data: newProduct,
  });
});

// 5. PUT /products/:id - Update an Existing Product
app.put("/products/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: `Invalid product ID '${req.params.id}'. ID must be a positive integer.`,
    });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({
      error: `Product with ID ${id} not found.`,
    });
  }

  const { name, category, price, quantity } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof category !== "string" ||
    !category.trim() ||
    typeof price !== "number" ||
    Number.isNaN(price) ||
    price < 0 ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    return res.status(400).json({
      error:
        "Invalid product payload. Required: name (string), category (string), price (non-negative number), quantity (non-negative integer).",
    });
  }

  const updatedProduct = {
    id,
    name: name.trim(),
    category: category.trim(),
    price,
    quantity,
  };

  products[index] = updatedProduct;

  res.status(200).json({
    message: "Product updated successfully.",
    data: updatedProduct,
  });
});

// 6. DELETE /products/:id - Delete a Product
app.delete("/products/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: `Invalid product ID '${req.params.id}'. ID must be a positive integer.`,
    });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({
      error: `Product with ID ${id} not found.`,
    });
  }

  const [deletedProduct] = products.splice(index, 1);

  res.status(200).json({
    message: "Product deleted successfully.",
    data: deletedProduct,
  });
});

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
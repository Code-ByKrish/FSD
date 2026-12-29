const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory book catalog
let books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Software Engineering",
    year: 2008,
    status: "Available",
  },
  {
    id: 2,
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    genre: "Computer Science",
    year: 2009,
    status: "Issued",
  },
  {
    id: 3,
    title: "Design Patterns",
    author: "Erich Gamma et al.",
    genre: "Architecture",
    year: 1994,
    status: "Available",
  },
];

let nextId = 4;

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// GET /api/books - Display all books
app.get("/api/books", (req, res) => {
  res.status(200).json({ count: books.length, data: books });
});

// POST /api/books - Add a new book
app.post("/api/books", (req, res) => {
  const { title, author, genre, year, status } = req.body;

  if (!title?.trim() || !author?.trim() || !genre?.trim()) {
    return res.status(400).json({
      error: "Title, author, and genre are required.",
    });
  }

  const parsedYear = Number(year);
  if (!Number.isInteger(parsedYear) || parsedYear < 1000 || parsedYear > 2100) {
    return res.status(400).json({
      error: "Please provide a valid publication year.",
    });
  }

  const validStatus = status === "Issued" ? "Issued" : "Available";

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim(),
    genre: genre.trim(),
    year: parsedYear,
    status: validStatus,
  };

  books.push(newBook);
  res.status(201).json({ message: "Book added successfully.", data: newBook });
});

// PUT /api/books/:id - Update book details
app.put("/api/books/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid book ID." });
  }

  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const { title, author, genre, year, status } = req.body;
  if (!title?.trim() || !author?.trim() || !genre?.trim()) {
    return res.status(400).json({
      error: "Title, author, and genre are required.",
    });
  }

  const parsedYear = Number(year);
  if (!Number.isInteger(parsedYear) || parsedYear < 1000 || parsedYear > 2100) {
    return res.status(400).json({
      error: "Please provide a valid publication year.",
    });
  }

  const updatedBook = {
    id,
    title: title.trim(),
    author: author.trim(),
    genre: genre.trim(),
    year: parsedYear,
    status: status === "Issued" ? "Issued" : "Available",
  };

  books[index] = updatedBook;
  res.status(200).json({ message: "Book updated successfully.", data: updatedBook });
});

// DELETE /api/books/:id - Delete a book
app.delete("/api/books/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid book ID." });
  }

  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const [deletedBook] = books.splice(index, 1);
  res.status(200).json({ message: "Book deleted successfully.", data: deletedBook });
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});
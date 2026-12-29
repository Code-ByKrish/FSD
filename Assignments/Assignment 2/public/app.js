const API_URL = "/api/books";

let allBooks = [];

const form = document.getElementById("bookForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const bookIdInput = document.getElementById("bookId");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const genreInput = document.getElementById("genre");
const yearInput = document.getElementById("year");
const statusInput = document.getElementById("status");
const searchInput = document.getElementById("searchInput");
const tableBody = document.getElementById("booksTableBody");
const toast = document.getElementById("toast");

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
}

function resetForm() {
  form.reset();
  bookIdInput.value = "";
  formTitle.textContent = "Add a New Book";
  submitBtn.textContent = "Add Book";
  cancelBtn.classList.add("hidden");
}

function updateStats(books) {
  document.getElementById("totalBooks").textContent = books.length;
  document.getElementById("availableBooks").textContent = books.filter(
    (b) => b.status === "Available"
  ).length;
}

function renderBooks(books) {
  updateStats(allBooks);

  if (!books.length) {
    tableBody.innerHTML = `<tr><td colspan="7">No books match your view.</td></tr>`;
    return;
  }

  tableBody.innerHTML = books
    .map((book) => {
      const badgeClass = book.status === "Available" ? "available" : "issued";
      return `
        <tr>
          <td>#${book.id}</td>
          <td><strong>${escapeHtml(book.title)}</strong></td>
          <td>${escapeHtml(book.author)}</td>
          <td>${escapeHtml(book.genre)}</td>
          <td>${book.year}</td>
          <td><span class="badge ${badgeClass}">${book.status}</span></td>
          <td>
            <div class="row-actions">
              <button class="btn small edit" onclick="startEdit(${book.id})">Edit</button>
              <button class="btn small delete" onclick="deleteBook(${book.id})">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

// GET all books
async function fetchBooks() {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();
    allBooks = json.data || [];
    applyFilter();
  } catch (err) {
    showToast("Failed to load books from server.", true);
  }
}

function applyFilter() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    renderBooks(allBooks);
    return;
  }
  const filtered = allBooks.filter(
    (b) =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.genre.toLowerCase().includes(q)
  );
  renderBooks(filtered);
}

// POST or PUT on form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    genre: genreInput.value.trim(),
    year: Number(yearInput.value),
    status: statusInput.value,
  };

  const editingId = bookIdInput.value;
  const method = editingId ? "PUT" : "POST";
  const url = editingId ? `${API_URL}/${editingId}` : API_URL;

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();

    if (!res.ok) {
      showToast(json.error || "Operation failed.", true);
      return;
    }

    showToast(json.message || "Saved successfully.");
    resetForm();
    fetchBooks();
  } catch (err) {
    showToast("Network error while saving book.", true);
  }
});

window.startEdit = function (id) {
  const book = allBooks.find((b) => b.id === id);
  if (!book) return;

  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  genreInput.value = book.genre;
  yearInput.value = book.year;
  statusInput.value = book.status;

  formTitle.textContent = `Edit Book #${book.id}`;
  submitBtn.textContent = "Update Book";
  cancelBtn.classList.remove("hidden");
  titleInput.focus();
};

window.deleteBook = async function (id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const json = await res.json();

    if (!res.ok) {
      showToast(json.error || "Could not delete book.", true);
      return;
    }

    showToast(json.message || "Book deleted.");
    if (bookIdInput.value === String(id)) resetForm();
    fetchBooks();
  } catch (err) {
    showToast("Network error while deleting book.", true);
  }
};

cancelBtn.addEventListener("click", resetForm);
searchInput.addEventListener("input", applyFilter);

fetchBooks();
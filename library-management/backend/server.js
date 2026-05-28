const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { User, Book, IssuedBook } = require("./models");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/libraryDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log("MongoDB Connected");
  seedAdminUser();
}).catch(err => console.error("MongoDB Connection Error:", err));

// Seed admin user for easy login
async function seedAdminUser() {
  const admin = await User.findOne({ username: "admin" });
  if (!admin) {
    await new User({ username: "admin", password: "password123" }).save();
  }
}

// --- Auth API ---
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password });
    if (user) res.json({ success: true, message: "Login successful" });
    else res.status(401).json({ success: false, message: "Invalid credentials" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- Book APIs ---
app.post("/books", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put("/books/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete("/books/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- Issued Book APIs ---
app.post("/issue", async (req, res) => {
  try {
    const issue = new IssuedBook(req.body);
    await issue.save();
    res.status(201).json(issue);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get("/issue", async (req, res) => {
  try {
    const issues = await IssuedBook.find();
    res.json(issues);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put("/issue/:id", async (req, res) => {
  try {
    const issue = await IssuedBook.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(issue);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(5005, () => console.log("Server running on http://localhost:5005"));

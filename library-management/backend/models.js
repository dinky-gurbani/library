const mongoose = require("mongoose");

// Users Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true }
});

// Books Schema
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  category: String,
  quantity: Number
});

// IssuedBooks Schema
const issuedBookSchema = new mongoose.Schema({
  studentName: String,
  bookTitle: String,
  issueDate: String,
  returnDate: String,
  status: { type: String, default: "Issued" } // "Issued" or "Returned"
});

const User = mongoose.model("User", userSchema);
const Book = mongoose.model("Book", bookSchema);
const IssuedBook = mongoose.model("IssuedBook", issuedBookSchema);

module.exports = { User, Book, IssuedBook };

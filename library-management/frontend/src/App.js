import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5005";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);

  // Form states
  const [newBook, setNewBook] = useState({ title: "", author: "", category: "", quantity: 1 });
  const [issueForm, setIssueForm] = useState({ studentName: "", bookTitle: "", issueDate: "", returnDate: "", status: "Issued" });

  useEffect(() => {
    if (isLoggedIn) {
      fetchBooks();
      fetchIssuedBooks();
    }
  }, [isLoggedIn]);

  // --- Auth ---
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // const res = await axios.post(`${API_URL}/login`, loginForm);
      // if (res.data.success) {
      setIsLoggedIn(true);
      // }
    } catch (err) {
      alert("Invalid credentials! Try admin / password123");
    }
  };

  // --- Data Fetching ---
  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_URL}/books`);
      setBooks(res.data);
    } catch (err) { console.error("Error fetching books"); }
  };

  const fetchIssuedBooks = async () => {
    try {
      const res = await axios.get(`${API_URL}/issue`);
      setIssuedBooks(res.data);
    } catch (err) { console.error("Error fetching issued books"); }
  };

  // --- Book Handlers ---
  const handleAddBook = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/books`, newBook);
    alert("Book added successfully!");
    fetchBooks();
    setNewBook({ title: "", author: "", category: "", quantity: 1 });
  };

  const handleDeleteBook = async (id) => {
    await axios.delete(`${API_URL}/books/${id}`);
    fetchBooks();
  };

  // --- Issue Handlers ---
  const handleIssueBook = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/issue`, issueForm);
    alert("Book issued successfully!");
    fetchIssuedBooks();
    setIssueForm({ studentName: "", bookTitle: "", issueDate: "", returnDate: "", status: "Issued" });
  };

  const handleReturnBook = async (id) => {
    await axios.put(`${API_URL}/issue/${id}`, { status: "Returned" });
    fetchIssuedBooks();
  };

  if (!isLoggedIn) {
    return (
      <div className="app-container">
        <div className="card login-card">
          <h2>Librarian Login</h2>
          <form onSubmit={handleLogin}>
            <input type="text" placeholder="Username (admin)" required value={loginForm.username} onChange={e => setLoginForm({ ...loginForm, username: e.target.value })} />
            <input type="password" placeholder="Password (password123)" required value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} />
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard calculations
  const totalBooks = books.reduce((sum, b) => sum + b.quantity, 0);
  const totalIssued = issuedBooks.filter(b => b.status === "Issued").length;
  const totalReturned = issuedBooks.filter(b => b.status === "Returned").length;

  return (
    <div className="app-container">
      <h1>📚 Library Management System</h1>
      <button onClick={() => setIsLoggedIn(false)} className="delete-btn">Logout</button>

      {/* DASHBOARD */}
      <div className="dashboard" style={{ marginTop: '20px' }}>
        <div className="dashboard-card">
          <h3>Total Books</h3>
          <p>{totalBooks}</p>
        </div>
        <div className="dashboard-card">
          <h3>Currently Issued</h3>
          <p>{totalIssued}</p>
        </div>
        <div className="dashboard-card">
          <h3>Returned Books</h3>
          <p>{totalReturned}</p>
        </div>
      </div>

      {/* ADD BOOK SECTION */}
      <div className="card">
        <h2>Add New Book</h2>
        <form onSubmit={handleAddBook}>
          <input type="text" placeholder="Book Title" required value={newBook.title} onChange={e => setNewBook({ ...newBook, title: e.target.value })} />
          <input type="text" placeholder="Author" required value={newBook.author} onChange={e => setNewBook({ ...newBook, author: e.target.value })} />
          <input type="text" placeholder="Category" required value={newBook.category} onChange={e => setNewBook({ ...newBook, category: e.target.value })} />
          <input type="number" placeholder="Quantity" required min="1" value={newBook.quantity} onChange={e => setNewBook({ ...newBook, quantity: parseInt(e.target.value) })} />
          <button type="submit">Add Book</button>
        </form>
      </div>

      {/* VIEW BOOKS */}
      <h2>Books Inventory</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>{b.quantity}</td>
              <td><button className="delete-btn" onClick={() => handleDeleteBook(b._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ISSUE BOOK SECTION */}
      <div className="card">
        <h2>Issue Book to Student</h2>
        <form onSubmit={handleIssueBook}>
          <input type="text" placeholder="Student Name" required value={issueForm.studentName} onChange={e => setIssueForm({ ...issueForm, studentName: e.target.value })} />
          <select required value={issueForm.bookTitle} onChange={e => setIssueForm({ ...issueForm, bookTitle: e.target.value })}>
            <option value="">-- Select a Book --</option>
            {books.map(b => <option key={b._id} value={b.title}>{b.title}</option>)}
          </select>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ flex: 1 }}>
              <label>Issue Date:</label>
              <input type="date" required value={issueForm.issueDate} onChange={e => setIssueForm({ ...issueForm, issueDate: e.target.value })} />
            </div>
            <div style={{ flex: 1 }}>
              <label>Return Date:</label>
              <input type="date" required value={issueForm.returnDate} onChange={e => setIssueForm({ ...issueForm, returnDate: e.target.value })} />
            </div>
          </div>
          <button type="submit">Issue Book</button>
        </form>
      </div>

      {/* VIEW ISSUED BOOKS */}
      <h2>Issued Books Records</h2>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Book Title</th>
            <th>Issue Date</th>
            <th>Return Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {issuedBooks.map(ib => (
            <tr key={ib._id}>
              <td>{ib.studentName}</td>
              <td>{ib.bookTitle}</td>
              <td>{ib.issueDate}</td>
              <td>{ib.returnDate}</td>
              <td><strong>{ib.status}</strong></td>
              <td>
                {ib.status === "Issued" && (
                  <button className="return-btn" onClick={() => handleReturnBook(ib._id)}>Mark Returned</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

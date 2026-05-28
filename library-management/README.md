# Library Management System

A minimalist Full Stack Library Management System built using the MERN stack (MongoDB, Express, React, Node.js). 
Designed specifically for a Third Year Full Stack Development Practical Exam.

## 1. Project Structure

```bash
library-management/
├── backend/
│   ├── server.js           # Express server and API routes
│   ├── models.js           # Mongoose schemas for Users, Books, and IssuedBooks
│   ├── package.json        # Backend dependencies
│   └── seed_books.json     # Optional sample books to import in Compass
│
├── frontend/
│   ├── public/
│   │   └── index.html      # HTML entry point
│   ├── src/
│   │   ├── App.js          # Single React page with all logic
│   │   ├── App.css         # Minimal styling
│   │   └── index.js        # React entry point
│   └── package.json        # Frontend dependencies
│
└── README.md               # Project documentation
```

## 2. Prerequisites

* Node.js installed
* MongoDB installed and running locally
* MongoDB Compass installed

## 3. Installation Steps

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## 4. MongoDB Compass Setup & Seeding

1. Open MongoDB Compass.
2. Connect using:
```bash
mongodb://127.0.0.1:27017
```
3. Create database:
* Database Name: `librarydb`
* Collection Name: `books`
4. Create additional collections:
* `users`
* `issuedbooks`
5. Optional:
Import the sample JSON file `backend/seed_books.json` into the `books` collection using:
* Click on `books` collection -> Add Data -> Import JSON or CSV File.

## 5. How to Run

### Start MongoDB
Open a new terminal and run:
```bash
mongod
```

### Start Backend Server
Open a new terminal and run:
```bash
cd backend
npm start
```
Backend runs on: `http://localhost:5000`

> **Note:** The backend automatically creates a default admin user for simple authentication:
> Username: `admin` | Password: `password123`

### Start Frontend React App
Open a new terminal and run:
```bash
cd frontend
npm start
```
Frontend runs on: `http://localhost:3000`

## 6. Short Viva Explanation Points

* **Architecture**: MERN Stack (MongoDB, Express, React, Node.js).
* **Frontend**: React handles UI, using Axios for API calls and `useState` for login state and form data.
* **Backend**: Express handles REST APIs for authentication, books, and issuing. 
* **Database**: MongoDB stores Users, Books, and IssuedBooks data using Mongoose schemas.
* **Flow**: The librarian logs in, manages the book inventory, issues books to students, and tracks returned books.
* **Design Pattern**: The entire application uses functional components and is self-contained within `App.js` for quick exam setup.

const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory books store
let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', genre: 'Programming', year: 2008 },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', year: 2018 },
  { id: 3, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', genre: 'Programming', year: 1999 },
];

// GET /books - Display all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author, genre, year } = req.body;
  if (!title || !author || !genre || !year) {
    return res.status(400).json({ error: 'All fields (title, author, genre, year) are required.' });
  }

  const nextId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;
  const newBook = { id: nextId, title, author, genre, year: Number(year) };
  books.push(newBook);

  res.status(201).json(newBook);
});

// PUT /books/:id - Update book details
app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const { title, author, genre, year } = req.body;
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (genre !== undefined) book.genre = genre;
  if (year !== undefined) book.year = Number(year);

  res.status(200).json(book);
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const deleted = books.splice(index, 1)[0];
  res.status(200).json({ message: 'Book deleted successfully', book: deleted });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});

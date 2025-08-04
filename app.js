const express = require('express');
const app = express();
const db = require('./db');
const bodyParser = require('body-parser');
const axios = require('axios');

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Home route - list all books
app.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM books ORDER BY date_read DESC');
  res.render('index', { books: result.rows });
});

// Add book form
app.get('/add', (req, res) => {
  res.render('add');
});

// Handle new book submission
app.post('/add', async (req, res) => {
  const { title, author, date_read, rating, notes, cover_id } = req.body;
  await db.query(
    'INSERT INTO books (title, author, date_read, rating, notes, cover_id) VALUES ($1, $2, $3, $4, $5, $6)',
    [title, author, date_read, rating, notes, cover_id]
  );
  res.redirect('/');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

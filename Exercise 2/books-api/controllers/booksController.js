const Book = require('../models/Book');

// GET /books?year=2022 - get all books, optionally filtered by publishedYear
async function getAllBooks(req, res) {
  try {
    const { year } = req.query;
    const filter = {};
    if (year) filter.publishedYear = Number(year);

    const books = await Book.find(filter);
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /books/search?genre=fiction
async function searchBooksByGenre(req, res) {
  try {
    const { genre } = req.query;
    if (!genre) {
      return res.status(400).json({ error: 'Query parameter "genre" is required' });
    }

    const books = await Book.find({ genre: new RegExp(genre, 'i') });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET /books/:id
async function getBookById(req, res) {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid book id' });
    }
    res.status(500).json({ error: err.message });
  }
}

// POST /books
async function createBook(req, res) {
  try {
    const { title, author, publishedYear, genre } = req.body;

    if (!title || !author) {
      return res.status(400).json({ error: 'Both "title" and "author" are required' });
    }

    const book = await Book.create({ title, author, publishedYear, genre });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// PUT /books/:id
async function updateBook(req, res) {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid book id' });
    }
    res.status(500).json({ error: err.message });
  }
}

// DELETE /books/:id
async function deleteBook(req, res) {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.json(book);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid book id' });
    }
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getAllBooks,
  searchBooksByGenre,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};

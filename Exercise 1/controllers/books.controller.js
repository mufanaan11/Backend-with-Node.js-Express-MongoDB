const books = require('../data/books');

// GET /books
function getAllBooks(req, res) {
  res.json(books);
}

// GET /books/search?author=James
function searchBooksByAuthor(req, res) {
  const { author } = req.query;
  if (!author) {
    return res.status(400).json({ error: 'Query parameter "author" is required' });
  }

  const matches = books.filter(book =>
    book.author.toLowerCase().includes(author.toLowerCase())
  );

  res.json(matches);
}

// GET /books/:id
function getBookById(req, res) {
  const book = books.find(b => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.json(book);
}

// POST /books
function createBook(req, res) {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Both "title" and "author" are required' });
  }

  const newBook = {
    id: books.length ? Math.max(...books.map(b => b.id)) + 1 : 1,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
}

// PUT /books/:id
function updateBookTitle(req, res) {
  const book = books.find(b => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: '"title" is required' });
  }

  book.title = title;
  res.json(book);
}

// DELETE /books/:id
function deleteBook(req, res) {
  const index = books.findIndex(b => b.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const [deleted] = books.splice(index, 1);
  res.json(deleted);
}

module.exports = {
  getAllBooks,
  searchBooksByAuthor,
  getBookById,
  createBook,
  updateBookTitle,
  deleteBook
};

const express = require('express');
const router = express.Router();
const booksController = require('../controllers/books.controller');

// Must come before /:id so "search" isn't treated as an id
router.get('/search', booksController.searchBooksByAuthor);

router.get('/', booksController.getAllBooks);
router.get('/:id', booksController.getBookById);
router.post('/', booksController.createBook);
router.put('/:id', booksController.updateBookTitle);
router.delete('/:id', booksController.deleteBook);

module.exports = router;

const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// Must come before /:id so "search" isn't treated as an id
router.get('/search', booksController.searchBooksByGenre);

router.get('/', booksController.getAllBooks);
router.get('/:id', booksController.getBookById);
router.post('/', booksController.createBook);
router.put('/:id', booksController.updateBook);
router.delete('/:id', booksController.deleteBook);

module.exports = router;

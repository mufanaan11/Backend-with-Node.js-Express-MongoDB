const express = require('express');
const booksRouter = require('./routes/books.routes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/books', booksRouter);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

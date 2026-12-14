const express = require('express');
const mongoose = require('mongoose');
const Books = require('./models/BooksSchema');

const app = express();
app.use(express.json());

const uri = 'mongodb+srv://habiba95_db_user:meMsyZVjJNwU3JrJ@cluster0.smam5wj.mongodb.net/?appName=Cluster0';

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Successful Connection to MongoDB');
  } catch (error) {
    console.log(error);
  }
};
databaseConnect();

app.get('/books', async (req, res) => {
  const allBooks = await Books.find();
  res.json(allBooks);
});

app.get('/books/:id', async (req, res) => {
  const filterId = req.params.id;
  const book = await Books.find({ _id: filterId });
  if (book.length === 0) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.json(book[0]);
});

app.post('/books', async (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }
  const newBook = await Books.create({
    title: title,
    author: author,
    year: year || null,
    available: true
  });
  res.status(201).json(newBook);
});

app.delete('/books/:id', async (req, res) => {
  const filterId = req.params.id;
  const result = await Books.deleteOne({ _id: filterId });
  if (result.matchedCount === 0) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.json({ message: 'Book deleted' });
});

app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const books = require('./models/BooksSchema');

const app = express();
app.use(express.json());

const uri = process.env.MONGODB_URI;

const databaseConnect = async () => {
  if (!uri) {
    throw new Error('MONGODB_URI is not configured');
  }

  await mongoose.connect(uri);
  console.log('Successful Connection to MongoDB');
};

app.get('/books', async (req, res) => {
  try {
    const allBooks = await books.find();
    res.json(allBooks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

app.get('/books/:id', async (req, res) => {
  try {
    const id = mongoose.isValidObjectId(req.params.id)
      ? new mongoose.Types.ObjectId(req.params.id)
      : Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const book = await books.findOne({ _id: id });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch book' });
  }
});

app.post('/books', async (req, res) => {
  try {
    const { title, author, year } = req.body;
    if (!title || !author) {
      return res.status(400).json({ error: 'Title and author are required' });
    }
    const newBook = await books.create({
      title,
      author,
      year: year || null,
      available: true
    });
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create book' });
  }
});

app.delete('/books/:id', async (req, res) => {
  try {
    const id = mongoose.isValidObjectId(req.params.id)
      ? new mongoose.Types.ObjectId(req.params.id)
      : Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const result = await books.deleteOne({ _id: id });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete book' });
  }
});

if (require.main === module) {
  databaseConnect()
    .then(() => {
      app.listen(5000, () => {
        console.log('Server is running on http://localhost:5000');
      });
    })
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}

module.exports = app;
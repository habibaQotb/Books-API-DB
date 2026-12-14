const mongoose = require('mongoose');
const booksSchema = new mongoose.Schema({}, {strict : false});
module.exports = mongoose.model('Books', booksSchema);
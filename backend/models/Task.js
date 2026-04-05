const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  text: String,
  userId: String
});

module.exports = mongoose.model('Task', taskSchema);
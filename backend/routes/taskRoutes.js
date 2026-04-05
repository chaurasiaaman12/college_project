const router = require('express').Router();
const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware');

// Get tasks
router.get('/', auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.userId });
  res.json(tasks);
});

// Add task
router.post('/', auth, async (req, res) => {
  const task = new Task({
    text: req.body.text,
    userId: req.user.userId
  });

  await task.save();
  res.send("Task added");
});

// Delete task
router.delete('/:id', auth, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;
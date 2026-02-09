// Load environment variables from config/.env
require('dotenv').config({ path: './config/.env' });

const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Connect to MongoDB using MONGO_URI from environment
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;

// GET: Return all users
app.get('/users', async (req, res) => {
  try {
    // Use Mongoose to find all users
    const users = await User.find();
    return res.json(users);
  } catch (err) {
    // Return 500 on error
    return res.status(500).json({ error: 'Server error' });
  }
});

// POST: Add a new user to the database
app.post('/users', async (req, res) => {
  try {
    // Create a new User document from request body
    const user = new User(req.body);
    // Save to MongoDB
    const saved = await user.save();
    return res.status(201).json(saved);
  } catch (err) {
    // Return 400 for validation errors, 500 otherwise
    return res.status(400).json({ error: err.message });
  }
});

// PUT: Edit a user by ID
app.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    // findByIdAndUpdate returns the updated document when { new: true }
    const updated = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'User not found' });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// DELETE: Remove a user by ID
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const removed = await User.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ error: 'User not found' });
    return res.json({ message: 'User deleted', user: removed });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

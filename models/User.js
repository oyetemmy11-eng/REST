// User model definition using Mongoose
// This schema defines the shape of user documents in MongoDB.
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // Full name of the user
  name: {
    type: String,
    required: true
  },
  // Email address (not enforced unique here, but typically should be)
  email: {
    type: String,
    required: true
  },
  // Age of the user
  age: {
    type: Number,
    default: 0
  },
  // Timestamp for when the user was created
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Export the model so it can be used in other parts of the app
module.exports = mongoose.model('User', userSchema);

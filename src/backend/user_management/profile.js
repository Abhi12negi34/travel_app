const express = require('express');
const router = express.Router();

// Mock user data (replace with database integration)
let users = [
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' }
];

// Middleware to find user by ID
const findUser = (req, res, next) => {
  const userId = req.params.userId;
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  req.user = user; // Attach user to request for later use
  next();
};

// Middleware to verify authorization (only allow access to own profile)
const authorizeUser = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Assuming authentication is handled elsewhere and user ID is available in the request
  const currentUserId = req.auth?.userId; 
  if (currentUserId !== req.user.id) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
};


// GET /users/{userId}/profile - Retrieve user profile
router.get('/users/:userId/profile', findUser, authorizeUser, (req, res) => {
  res.status(200).json(req.user);
});

// PUT /users/{userId}/profile - Update user profile
router.put('/users/:userId/profile', findUser, authorizeUser, (req, res) => {
  const userId = req.params.userId;
  const updatedData = req.body;

  // Input validation
  if (!updatedData?.name || typeof updatedData.name !== 'string') {
    return res.status(400).json({ error: 'Invalid name provided' });
  }


  // Simulate database update (replace with actual database logic)
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updatedData }; // Merge existing data with updates
    res.status(200).json(users[userIndex]);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

module.exports = router;
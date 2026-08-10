const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const { getUserByEmail } = require('../MOD-001/user_data'); // Assuming MOD-001 handles user data access

const router = express.Router();

// Rate limiting middleware
const loginLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour window
  maxRequests: 5, // Max 5 attempts per hour
  message: 'Too many login attempts. Please try again later.',
});

// Login endpoint
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Input validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await getUserByEmail(email);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Compare passwords using bcrypt
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' }); // Adjust expiration as needed

    res.status(200).json({ token });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' }); // Avoid revealing specific error details
  }
});


module.exports = router;
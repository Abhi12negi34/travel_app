const express = require('express');
const router = express.Router();

// Mock booking data (replace with database access in a real application)
const bookings = [
  {
    userId: 'user123',
    bookingId: 'book456',
    totalPrice: 200.00,
    checkInDate: '2024-07-10',
    destination: 'Paris',
    checkOutDate: '2024-07-15',
    accommodation: 'Hotel Eiffel'
  },
  {
    userId: 'user456',
    bookingId: 'book789',
    totalPrice: 150.00,
    checkInDate: '2024-08-01',
    destination: 'London',
    checkOutDate: '2024-08-05',
    accommodation: 'The Ritz'
  }
];

// Middleware to enforce authentication (replace with actual authentication logic)
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  // In a real application, verify the token and user identity here
  req.userId = 'user123'; // Assume authenticated for now (replace with actual logic)
  next();
}

// API endpoint to view a booking by ID
router.get('/bookings/:bookingId', authenticate, (req, res) => {
  const bookingId = req.params.bookingId;

  if (!bookingId) {
    return res.status(400).json({ message: 'Booking ID is required' });
  }

  // Find the booking in the mock data
  const booking = bookings.find(b => b.bookingId === bookingId);

  if (!booking) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  
  // Authorization check: ensure the user owns the booking
  if (req.userId !== booking.userId) {
      return res.status(403).json({message: "Forbidden - You do not have permission to view this booking."})
  }

  // Return the booking details
  res.status(200).json(booking);
});

module.exports = router;
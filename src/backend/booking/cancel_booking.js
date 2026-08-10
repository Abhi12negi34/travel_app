const { authenticate } = require('MOD-011'); // Assuming MOD-011 handles authentication

async function cancelBooking(req, res) {
  try {
    const bookingId = req.params.bookingId;

    // Authentication and Authorization check
    const user = await authenticate(req);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }


    // Input validation (basic, more comprehensive validation might be needed)
    if (!bookingId || typeof bookingId !== 'string') {
      return res.status(400).json({ message: 'Invalid Booking ID' });
    }

    // Database interaction (replace with your actual database logic)
    const db = require('../db'); // Assuming you have a database connection setup in ../db.js
    let booking = await db.query('SELECT * FROM bookings WHERE id = ?', [bookingId]);
    if (!booking || booking.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking = booking[0]; // Get the first (and only) element of the array

    // Check if cancellation is allowed (e.g., before check-in date)
    const checkInDate = new Date(booking.check_in_date);
    const currentDate = new Date();

    if (currentDate > checkInDate) {
      return res.status(400).json({ message: 'Cancellation not allowed after check-in date.' });
    }


    // Payment processing - integrate with your payment gateway here.  Handle failures gracefully.
    try {
        // Example: Assuming you have a function to process refunds in another module.
        const refundSuccessful = await processRefund(booking.payment_id, booking.total_amount); // Replace with actual logic

        if (!refundSuccessful) {
          // Log the failure for investigation.  Do *not* expose details to the user.
          console.error('Payment refund failed for booking ID:', bookingId);
          return res.status(500).json({ message: 'Cancellation successful, but payment refund is pending review.' }); //Or a more generic error.
        }

    } catch (paymentError) {
      console.error('Error during refund processing:', paymentError);
      return res.status(500).json({ message: 'Error processing refund' });
    }



    // Update booking status to 'cancelled'
    await db.query('UPDATE bookings SET status = ? WHERE id = ?', ['cancelled', bookingId]);

    res.status(204).send(); // No content on successful cancellation

  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}


// Mock function for processing refunds - replace with real implementation
async function processRefund(paymentId, amount) {
  // In a real application, this would interact with a payment gateway API.
  // For testing purposes, we simulate success or failure.
  return new Promise((resolve) => {
    setTimeout(() => {
      const random = Math.random();
      resolve(random > 0.1); // Simulate 90% success rate
    }, 500);
  });
}

module.exports = { cancelBooking };
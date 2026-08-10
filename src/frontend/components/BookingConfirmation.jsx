import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BookingConfirmation = ({ bookingDetails }) => {
  const [paymentStatus, setPaymentStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (bookingDetails) {
      // Process payment when component mounts and booking details are available
      processPayment(bookingDetails.bookingId);
    }
  }, [bookingDetails]);

  const processPayment = async (bookingId) => {
    try {
      // Replace with actual payment details from user input or a secure storage
      const paymentDetails = {
        cardNumber: '************1234', // Masked for security
        expiryDate: '12/25',
        cvv: '***',
        amount: 100, // Example amount - should be calculated dynamically based on booking
      };

      const response = await axios.post('/payments', { bookingId, paymentDetails });
      setPaymentStatus(response.data.message);
    } catch (err) {
      setError('Payment processing failed.');
      console.error("Error during payment:", err);
        if (err.response && err.response.status === 400){
            setError("Invalid Payment Details");
        }
    }
  };

  if (!bookingDetails) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>Booking Confirmation</h2>
      <p>Booking ID: {bookingDetails.bookingId}</p>
      {paymentStatus ? (
        <p style={{ color: 'green' }}>{paymentStatus}</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <p>Processing payment...</p>
      )}
    </div>
  );
};

export default BookingConfirmation;
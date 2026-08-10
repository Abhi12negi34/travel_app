import React, { useState } from 'react';
import axios from 'axios';

const BookingForm = ({ accommodationId }) => {
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [error, setError] = useState('');
  const [bookingId, setBookingId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate input dates - basic check, can be improved with date validation library
    if (!checkInDate || !checkOutDate) {
      setError('Please enter both check-in and check-out dates.');
      return;
    }

    try {
      const response = await axios.post('/bookings', {
        checkInDate,
        checkOutDate,
        accommodationId,
      });

      setBookingId(response.data.id);
      setError(''); // Clear any previous errors
      alert('Booking created successfully!');

    } catch (err) {
      if (err.response && err.response.status === 409) {
        setError('Accommodation unavailable for the selected dates.');
      } else {
        setError('Failed to create booking. Please try again.');
        console.error(err); // Log error for debugging
      }
    }
  };

  const handlePayment = async () => {
     if (!bookingId) {
        alert("Please create a booking first.");
        return;
     }

     try {
       // Placeholder for payment details. In real application, collect payment info from the user
       const paymentDetails = {
         method: "credit_card",
         amount: 100, //Example amount.  Fetch correct amount based on booking duration/accommodation
         currency: "USD"
       };

      const paymentResponse = await axios.post('/payments', {
        bookingId: bookingId,
        paymentDetails: paymentDetails,
      });

      if (paymentResponse.status === 200) {
          alert("Payment successful!");
          // In a real application, you would redirect the user to a confirmation page or update the UI accordingly.
      } else {
          throw new Error('Payment failed');
      }


     } catch (err) {

       if(err.response && err.response.status === 400){
           alert("Payment failed.");
       }else{
        alert('Payment failed. Please try again.');
        console.error(err);
       }

     }
  };



  return (
    <div>
      <h2>Book Accommodation</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="checkInDate">Check-in Date:</label>
          <input
            type="date"
            id="checkInDate"
            value={checkInDate}
            onChange={(e) => setCheckInDate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="checkOutDate">Check-out Date:</label>
          <input
            type="date"
            id="checkOutDate"
            value={checkOutDate}
            onChange={(e) => setCheckOutDate(e.target.value)}
          />
        </div>
        <button type="submit">Book Now</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

       {bookingId && (
         <div>
           <h3>Booking ID: {bookingId}</h3>
           <button onClick={handlePayment}>Pay Now</button>
         </div>
       )}


    </div>
  );
};

export default BookingForm;
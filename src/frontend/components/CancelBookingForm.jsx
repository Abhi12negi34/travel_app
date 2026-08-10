import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { authenticate } from '../services/authService'; // Assuming authentication is handled in a separate service

const CancelBookingForm = ({ bookingId }) => {
  const [cancellationReason, setCancellationReason] = useState('');
  const [error, setError] = useState(null);
  const [isCancelled, setIsCancelled] = useState(false);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    // Optional: Fetch booking details to pre-populate information or show a warning if already cancelled.
    // This could involve calling another API endpoint (not defined in the provided specs) 
    // For example, getBookingDetails(bookingId) and then check the 'status' field
  }, [bookingId]);

  const handleCancel = async () => {
    try {
      if (!authenticate()) { // Check authentication before proceeding
        setError("Unauthorized: Please log in to cancel your booking.");
        return;
      }

      // Basic input validation - could be more robust.
      if (cancellationReason.trim() === '') {
        setError('Please provide a reason for cancellation.');
        return;
      }

      const response = await axios.delete(`/bookings/${bookingId}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}` // Assuming token is stored in local storage
          }
      });

      if (response.status === 204) {
        setIsCancelled(true);
        setError(null);
        alert('Booking cancelled successfully!');
        navigate('/bookings'); // Redirect to bookings page after successful cancellation
      } else {
        setError('Failed to cancel booking.');
      }

    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('Booking not found.');
      } else if (err.response && err.response.status === 401){
          setError("Unauthorized: Please log in to cancel your booking.");
      }
       else {
        // Handle payment processing failures or other errors gracefully
        console.error("Error cancelling booking:", err);
        setError('An error occurred while cancelling the booking. Please try again.');
      }
    }
  };

  if (isCancelled) {
    return <div>Booking successfully cancelled.</div>;
  }

  return (
    <div>
      <h2>Cancel Booking</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <label htmlFor="cancellationReason">Reason for Cancellation:</label>
      <textarea
        id="cancellationReason"
        value={cancellationReason}
        onChange={(e) => setCancellationReason(e.target.value)}
        required
      />
      <button onClick={handleCancel}>Cancel Booking</button>
    </div>
  );
};

export default CancelBookingForm;
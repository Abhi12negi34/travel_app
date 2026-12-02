import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import axios from 'axios';

const ModifyBookingForm = ({ bookingId }) => {
  const [checkInDate, setCheckInDate] = useState(new Date());
  const [checkOutDate, setCheckOutDate] = useState(new Date());
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Fetch booking details and pre-populate the form (optional)
    // This can be implemented if needed
  }, [bookingId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input Validation
    if (!checkInDate || !checkOutDate) {
      setError('Please select both check-in and check-out dates.');
      return;
    }

    if (checkInDate >= checkOutDate) {
      setError('Check-out date must be after check-in date.');
      return;
    }

    try {
      // API call to modify booking
      const response = await axios.put(`/bookings/${bookingId}`, {
        checkInDate: checkInDate.toISOString().split('T')[0], // Format as YYYY-MM-DD
        checkOutDate: checkOutDate.toISOString().split('T')[0], // Format as YYYY-MM-DD
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}` // Assuming token is stored in local storage
        }
      });

      if (response.status === 200) {
        setSuccess('Booking modified successfully!');
        setError('');
        // Reset form or redirect as needed
        setTimeout(() => setSuccess(''), 3000); // Clear success message after 3 seconds
      } else {
        setError('Failed to modify booking.');
      }
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('Booking not found.');
      } else if (err.response && err.response.status === 401) {
          setError("Unauthenticated user.");
      } else if (err.response && err.response.status === 400) {
          setError(err.response.data?.message || "Requested dates are unavailable");
      } else {
        setError('An error occurred while modifying the booking.');
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h2>Modify Booking</h2>
      {success && <p style={{ color: 'green' }}>{success}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="checkInDate">Check-in Date:</label>
          <DatePicker
            id="checkInDate"
            selected={checkInDate}
            onChange={(date) => setCheckInDate(date)}
            dateFormat="yyyy-MM-dd"
          />
        </div>

        <div>
          <label htmlFor="checkOutDate">Check-out Date:</label>
          <DatePicker
            id="checkOutDate"
            selected={checkOutDate}
            onChange={(date) => setCheckOutDate(date)}
            dateFormat="yyyy-MM-dd"
          />
        </div>

        <button type="submit">Modify Booking</button>
      </form>
    </div>
  );
};

export default ModifyBookingForm;
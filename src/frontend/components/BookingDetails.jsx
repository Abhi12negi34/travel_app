import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const BookingDetails = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        // Ensure the token is retrieved from a secure location (e.g., localStorage, cookies)
        const token = localStorage.getItem('token'); // Or however you store it
        if (!token) {
          setError("Unauthorized: No token found.");
          return;
        }

        const response = await axios.get(`/bookings/${bookingId}`, {
          headers: {
            Authorization: `Bearer ${token}` // Add the token to the headers
          }
        });

        setBooking(response.data);
        setError(null); 
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setError("Booking not found");
        } else if (err.response && err.response.status === 401) {
          setError("Unauthorized: Invalid token or permissions.");
        } else {
          setError("An error occurred fetching the booking details.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!booking) {
    return null; // Should not reach here due to error handling.
  }

  return (
    <div>
      <h2>Booking Details</h2>
      <p><strong>User ID:</strong> {booking.userId}</p>
      <p><strong>Booking ID:</strong> {booking.bookingId}</p>
      <p><strong>Total Price:</strong> ${booking.totalPrice}</p>
      <p><strong>Check-in Date:</strong> {new Date(booking.checkInDate).toLocaleDateString()}</p>
      <p><strong>Destination:</strong> {booking.destination}</p>
      <p><strong>Check-out Date:</strong> {new Date(booking.checkOutDate).toLocaleDateString()}</p>
      <p><strong>Accommodation:</strong> {booking.accommodation}</p>
    </div>
  );
};

export default BookingDetails;
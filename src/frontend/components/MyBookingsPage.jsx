import React, { useState, useEffect } from 'react';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Replace with actual API call to fetch user bookings.  Assuming a GET request to /bookings is not available on the backend so fetching from local storage for demonstration purposes only.
    const storedBookings = localStorage.getItem('userBookings');
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
      setLoading(false);
    } else {
      setBookings([]);
      setLoading(false);
    }

  }, []);


  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return <p>Loading bookings...</p>;
  }

  if (error) {
    return <p>Error loading bookings: {error}</p>;
  }

  return (
    <div>
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>You have no upcoming bookings.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Accommodation ID</th>
              <th>Check-In Date</th>
              <th>Check-Out Date</th>
              <th>Payment Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.accommodationId}</td>
                <td>{formatDate(booking.checkInDate)}</td>
                <td>{formatDate(booking.checkOutDate)}</td>
                <td>{booking.paymentStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyBookingsPage;
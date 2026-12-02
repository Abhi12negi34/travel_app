import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const PaymentConfirmation = () => {
    const { bookingId } = useParams();
    const [confirmationDetails, setConfirmationDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBookingDetails = async () => {
            try {
                const response = await axios.get(`/bookings/${bookingId}`);
                setConfirmationDetails(response.data);
            } catch (err) {
                setError(err.message || 'Failed to fetch booking details.');
                console.error("Error fetching booking:", err); 
            } finally {
                setLoading(false);
            }
        };

        fetchBookingDetails();
    }, [bookingId]);

    if (loading) {
        return <div>Loading confirmation...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!confirmationDetails) {
        return <div>Booking not found.</div>;
    }

    return (
        <div>
            <h2>Payment Confirmation</h2>
            <p>Thank you for your booking!</p>
            <p><strong>Booking ID:</strong> {bookingId}</p>
            <p><strong>Accommodation ID:</strong> {confirmationDetails.accommodationId}</p>
            <p><strong>Check-in Date:</strong> {new Date(confirmationDetails.checkInDate).toLocaleDateString()}</p>
            <p><strong>Check-out Date:</strong> {new Date(confirmationDetails.checkOutDate).toLocaleDateString()}</p>
            {/* Add more details as needed */}
            <p>A confirmation email has been sent to your registered email address.</p>
        </div>
    );
};

export default PaymentConfirmation;
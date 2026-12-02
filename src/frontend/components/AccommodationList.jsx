import React, { useState, useEffect } from 'react';

const AccommodationList = ({ destinationId, checkInDate, checkOutDate }) => {
  const [accommodations, setAccommodations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAccommodations = async () => {
      try {
        const response = await fetch(`/accommodations?destinationId=${destinationId}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setAccommodations(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (destinationId && checkInDate && checkOutDate) {
      fetchAccommodations();
    } else {
      setAccommodations([]); // Clear accommodations if destination or dates are missing.
      setLoading(false);
    }
  }, [destinationId, checkInDate, checkOutDate]);

  if (loading) {
    return <p>Loading accommodations...</p>;
  }

  if (error) {
    return <p>Error fetching accommodations: {error.message}</p>;
  }

  if (accommodations.length === 0) {
    return <p>No accommodations found for the selected destination and dates.</p>;
  }

  return (
    <div>
      <h2>Accommodations</h2>
      <ul>
        {accommodations.map((accommodation) => (
          <li key={accommodation.id}>
            {accommodation.name} - ${accommodation.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AccommodationList;
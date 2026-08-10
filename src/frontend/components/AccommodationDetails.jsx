import React, { useState, useEffect } from 'react';

const AccommodationDetails = ({ accommodationId }) => {
  const [accommodation, setAccommodation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch accommodation details when the component mounts or accommodationId changes
    const fetchAccommodationDetails = async () => {
      try {
        // Replace with your actual API endpoint to fetch accommodation details by ID
        const response = await fetch(`/accommodations/${accommodationId}`);

        if (!response.ok) {
          throw new Error(`Failed to fetch accommodation details: ${response.status}`);
        }

        const data = await response.json();
        setAccommodation(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAccommodationDetails();
  }, [accommodationId]);

  if (loading) {
    return <p>Loading accommodation details...</p>;
  }

  if (error) {
    return <p>Error fetching accommodation details: {error.message}</p>;
  }

  if (!accommodation) {
    return <p>Accommodation not found.</p>;
  }

  return (
    <div>
      <h2>{accommodation.name}</h2>
      <p>Price per night: ${accommodation.price}</p>
      {/* Add more details as needed */}
    </div>
  );
};

export default AccommodationDetails;
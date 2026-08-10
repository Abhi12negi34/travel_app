import React from 'react';

const AccommodationCard = ({ accommodation }) => {
  return (
    <div className="accommodation-card">
      <h3>{accommodation.name}</h3>
      <p>Price: ${accommodation.price}</p>
      {/* Add more details as needed, e.g., address, amenities */}
    </div>
  );
};

export default AccommodationCard;
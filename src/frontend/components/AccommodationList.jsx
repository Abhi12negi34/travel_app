import React from 'react';
import AccommodationCard from './AccommodationCard';

const AccommodationList = ({ accommodations }) => {
  if (!accommodations) {
    return <p>Data unavailable.</p>;
  }

  if (accommodations.length === 0) {
    return <p>No accommodations found.</p>;
  }

  return (
    <div className="accommodation-list">
      {accommodations.map((accommodation) => (
        <AccommodationCard key={accommodation.id} accommodation={accommodation} />
      ))}
    </div>
  );
};

export default AccommodationList;
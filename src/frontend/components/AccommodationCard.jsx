import React from 'react';
import PropTypes from 'prop-types';
import { sanitize } from 'MOD-004'; // Assuming MOD-004 provides a sanitize function for XSS protection

const AccommodationCard = ({ accommodation }) => {
  if (!accommodation) {
    return <p>Data unavailable.</p>;
  }

  const { name, description, price, imageUrl } = accommodation;

  // Sanitize potentially unsafe data
  const safeName = sanitize(name);
  const safeDescription = sanitize(description);

  return (
    <div className="accommodation-card">
      {imageUrl && (
        <img src={imageUrl} alt={safeName} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      )}
      <h3>{safeName}</h3>
      <p>{safeDescription}</p>
      <p>Price: ${price}</p>
    </div>
  );
};

AccommodationCard.propTypes = {
  accommodation: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    imageUrl: PropTypes.string,
  }).isRequired,
};

export default AccommodationCard;
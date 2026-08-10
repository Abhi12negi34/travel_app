import React, { useState, useEffect } from 'react';

const DestinationSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [destinations, setDestinations] = useState([]);
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [accommodations, setAccommodations] = useState([]);

  useEffect(() => {
    if (searchTerm) {
      fetch(`/destinations?query=${searchTerm}`)
        .then(response => response.json())
        .then(data => setDestinations(data))
        .catch(error => console.error('Error fetching destinations:', error));
    } else {
      setDestinations([]);
    }
  }, [searchTerm]);

  const handleDestinationSelect = (destinationId) => {
    setSelectedDestinationId(destinationId);
  };

  const fetchAccommodations = () => {
    if (!selectedDestinationId || !checkInDate || !checkOutDate) {
      alert('Please select a destination and dates.');
      return;
    }

    fetch(`/accommodations?destinationId=${selectedDestinationId}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`)
      .then(response => response.json())
      .then(data => setAccommodations(data))
      .catch(error => console.error('Error fetching accommodations:', error));
  };

  return (
    <div>
      <h2>Destination Search</h2>
      <input
        type="text"
        placeholder="Search for a destination..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {destinations.map((destination) => (
          <li key={destination.id} onClick={() => handleDestinationSelect(destination.id)}>
            {destination.name}
          </li>
        ))}
      </ul>

      <h3>Accommodations</h3>
      <div>
        <label>Check-in Date:</label>
        <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} />
      </div>
      <div>
        <label>Check-out Date:</label>
        <input type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} />
      </div>
      <button onClick={fetchAccommodations}>Search Accommodations</button>

      <ul>
        {accommodations.map((accommodation) => (
          <li key={accommodation.id}>{accommodation.name} - ${accommodation.price}</li>
        ))}
      </ul>
    </div>
  );
};

export default DestinationSearch;
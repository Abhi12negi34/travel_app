import React, { useState, useEffect } from 'react';

const DestinationList = () => {
  const [destinations, setDestinations] = useState([]);
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [accommodations, setAccommodations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch destinations on component mount
    fetch('/destinations?query=' + searchQuery)
      .then(response => response.json())
      .then(data => setDestinations(data))
      .catch(error => console.error('Error fetching destinations:', error));
  }, [searchQuery]);

  const handleDestinationSelect = (destinationId) => {
    setSelectedDestinationId(destinationId);
  };

  useEffect(() => {
    // Fetch accommodations when a destination is selected
    if (selectedDestinationId) {
      fetch('/accommodations?destinationId=' + selectedDestinationId)
        .then(response => response.json())
        .then(data => setAccommodations(data))
        .catch(error => console.error('Error fetching accommodations:', error));
    }
  }, [selectedDestinationId]);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div>
      <h2>Destinations</h2>
      <input type="text" placeholder="Search destinations..." value={searchQuery} onChange={handleSearchChange} />
      <ul>
        {destinations.map((destination) => (
          <li key={destination.id} onClick={() => handleDestinationSelect(destination.id)}>
            {destination.name}
          </li>
        ))}
      </ul>

      {selectedDestinationId && (
        <div>
          <h2>Accommodations in {destinations.find(d => d.id === selectedDestinationId)?.name}</h2>
          <ul>
            {accommodations.map((accommodation) => (
              <li key={accommodation.id}>
                {accommodation.name} - ${accommodation.price}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DestinationList;
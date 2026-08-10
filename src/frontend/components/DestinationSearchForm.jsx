import React, { useState } from 'react';
import destinationApi from '../api/destinationApi';

const DestinationSearchForm = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Input validation: Prevent very long queries
    if (searchQuery.length > 255) {
      setError('Search query is too long.');
      return;
    }

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const response = await destinationApi.getDestinations({ query: searchQuery });

      if (response.status === 200) {
        setResults(response.body);
      }
    } catch (err) {
      if (err.response && err.response.status === 400) {
        setError('Invalid search parameters.');
      } else if (err.code === 'ECONNABORTED') {
        setError('Request timed out.');
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter destination..."
          value={searchQuery}
          onChange={handleInputChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul>
        {results.map((destination) => (
          <li key={destination.id}>
            {destination.city}, {destination.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DestinationSearchForm;
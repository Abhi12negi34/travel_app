const express = require('express');
const router = express.Router();

// Mock destination data (replace with database integration in a real application)
const destinations = [
  { id: '1', city: 'Paris', name: 'Eiffel Tower' },
  { id: '2', city: 'London', name: 'Buckingham Palace' },
  { id: '3', city: 'New York', name: 'Statue of Liberty' },
  { id: '4', city: 'Tokyo', name: 'Tokyo Skytree' },
  { id: '5', city: 'Rome', name: 'Colosseum' },
];

// API endpoint for searching destinations
router.get('/destinations', (req, res) => {
  const query = req.query.query;

  // Input validation: Check for invalid or missing query parameters
  if (!query) {
    return res.status(400).json({ error: 'Invalid query parameter' });
  }

  // Edge case: Handle very long queries to prevent denial of service
  if (query.length > 255) { // Example limit, adjust as needed
      return res.status(400).json({error: "Query too long"});
  }


  // Search destinations based on the query (case-insensitive)
  const results = destinations.filter(destination =>
    destination.city.toLowerCase().includes(query.toLowerCase()) ||
    destination.name.toLowerCase().includes(query.toLowerCase())
  );

  // Handle empty search query gracefully 
  if(results.length === 0){
      return res.status(200).json([]); // Return an empty array, not an error.
  }

  res.status(200).json(results);
});


module.exports = router;
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || ''; // Use environment variable for base URL

const destinationApi = {
  searchDestinations: async (query) => {
    // Input validation to prevent injection attacks and handle edge cases
    if (typeof query !== 'string') {
      throw new Error('Invalid query parameter. Query must be a string.');
    }

    if (query.length > 255) { // Limit search query length
        throw new Error("Search query is too long.");
    }

    try {
      const response = await axios.get(`${API_BASE_URL}/destinations?query=${encodeURIComponent(query)}`, {
        timeout: 10000, // Set a timeout of 10 seconds
      });

      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error(`API request failed with status ${response.status}`);
      }
    } catch (error) {
      if (error.request && error.request.timeout) {
        // Handle timeout errors gracefully
        console.error('API request timed out:', error);
        throw new Error('API request timed out. Please try again.');
      } else if(error.response && error.response.status === 400){
          throw new Error("Invalid query parameters");
      }
      else {
        console.error('Error searching destinations:', error);
        throw error; // Re-throw the error for handling in the component
      }
    }
  },
};

export default destinationApi;
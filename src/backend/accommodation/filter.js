// src/backend/accommodation/filter.js

const { getAccommodations } = require('MOD-004'); // Assuming MOD-004 provides accommodation data access

/**
 * Filters accommodations based on the provided criteria.
 * @param {object} filters - The filter parameters.  Can include 'amenities' (array of strings) and 'price_min' (number).
 * @returns {Promise<Array>} A promise that resolves to an array of filtered accommodation objects.
 * @throws {Error} If the filter parameters are invalid.
 */
async function filterAccommodations(filters) {
  if (!filters || typeof filters !== 'object') {
    return Promise.reject({ status: 400, message: 'Invalid filter parameters' });
  }

  const { amenities, price_min } = filters;

  // Input validation - crucial for security
  if (amenities && !Array.isArray(amenities)) {
    return Promise.reject({ status: 400, message: 'Amenities must be an array' });
  }
  if (price_min !== undefined && typeof price_min !== 'number') {
    return Promise.reject({ status: 400, message: 'Price min must be a number' });
  }


  try {
    const accommodations = await getAccommodations();

    let filteredAccommodations = accommodations;

    if (amenities && amenities.length > 0) {
      filteredAccommodations = filteredAccommodations.filter(accommodation =>
        accommodation.amenities?.some(amenity => amenities.includes(amenity))
      );
    }

    if (price_min !== undefined) {
      filteredAccommodations = filteredAccommodations.filter(accommodation => accommodation.price >= price_min);
    }


    return filteredAccommodations;
  } catch (error) {
    // Handle errors from MOD-004 or other data access issues
    console.error('Error fetching/filtering accommodations:', error);
    throw error; // Re-throw to allow calling function to handle it, potentially returning a 500 error.
  }
}

module.exports = { filterAccommodations };
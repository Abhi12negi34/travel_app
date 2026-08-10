const { accommodations } = require('MOD-006'); // Assuming MOD-006 provides accommodation data

/**
 * Sorts accommodations based on specified criteria.
 * @param {string} sortBy - The field to sort by (e.g., 'city', 'name').
 * @param {string} sortOrder - The sorting order ('asc' or 'desc'). Defaults to 'asc'.
 * @returns {Array<object>} - A sorted list of accommodations.  Returns an empty array if no accommodations are present.
 * @throws {Error} - If the sort criteria is invalid.
 */
function sortAccommodations(sortBy, sortOrder) {

    // Input validation: prevent injection attacks and ensure valid parameters
    if (typeof sortBy !== 'string') {
        throw new Error('Invalid sortBy parameter');
    }

    if (typeof sortOrder !== 'string' || (sortOrder.toLowerCase() !== 'asc' && sortOrder.toLowerCase() !== 'desc')) {
        throw new Error('Invalid sortOrder parameter');
    }

    const validSortKeys = ['city', 'name']; // Define allowed sorting keys to prevent arbitrary access
    if (!validSortKeys.includes(sortBy)) {
        throw new Error('Invalid sortBy key');
    }

    const accommodationList = accommodations.getAccommodations();


    if (!accommodationList || accommodationList.length === 0) {
        return []; // Handle the case where there are no accommodations
    }

    // Create a copy of the array to avoid modifying the original data
    const sortedAccommodations = [...accommodationList];

    sortedAccommodations.sort((a, b) => {
        let comparison = 0;

        if (sortBy === 'city') {
            comparison = a.city.localeCompare(b.city);
        } else if (sortBy === 'name') {
            comparison = a.name.localeCompare(b.name);
        }

        return sortOrder.toLowerCase() === 'desc' ? -comparison : comparison;
    });

    return sortedAccommodations;
}


module.exports = {
    sortAccommodations
};
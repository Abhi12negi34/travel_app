import { isValidNumber } from '../utils/validation';

const API_URL = '/accommodations'; // Assuming a relative URL for local development.  Adjust as needed.

async function fetchAccommodations(filters) {
    try {
        // Input Validation: crucial to prevent injection attacks and ensure data integrity
        if (filters && typeof filters !== 'object') {
            throw new Error('Invalid filters format. Filters must be an object.');
        }

        const { amenities, price_min } = filters || {};

        if (amenities && !Array.isArray(amenities)) {
            throw new Error("Amenities filter must be an array.");
        }

        if (price_min !== undefined && !isValidNumber(price_min)) {
           throw new Error("Price min must be a valid number");
        }


        const params = {};
        if (amenities) {
            params.amenities = amenities;
        }
        if (price_min !== undefined) {
            params.price_min = price_min;
        }

        const response = await fetch(API_URL + '?' + new URLSearchParams(params), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json', // Assuming the API expects JSON, adjust if needed.
            },
        });

        if (!response.ok) {
            let errorData;
            try{
                errorData = await response.json(); // Attempt to parse error message from API
            }catch(parseError){
                errorData = {message: `API returned status ${response.status}`};
            }

            if (response.status === 400) {
                throw new Error(`Invalid filter parameters: ${errorData?.message || 'Unknown error'}`); //Propagate error message from backend
            } else{
                throw new Error(`API request failed with status ${response.status}: ${errorData?.message || 'Unknown error'}`);
            }
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error('Error fetching accommodations:', error);
        throw error; // Re-throw to allow calling component to handle the error.
    }
}


export { fetchAccommodations };
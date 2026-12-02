import React, { useState, useEffect } from 'react';
import { GoogleMap, Marker } from '@react-google-maps/api';
import axios from 'axios';

const MapDisplay = ({ destinationId }) => {
  const [accommodations, setAccommodations] = useState([]);
  const [mapCenter, setMapCenter] = useState({ lat: 0, lng: 0 }); // Default center
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!destinationId) return;

    const fetchAccommodations = async () => {
      try {
        // Replace with your actual API endpoint for accommodations
        const response = await axios.get(`/accommodations?destinationId=${destinationId}`);
        setAccommodations(response.data);

        if (response.data.length > 0) {
          // Calculate map center based on accommodation locations (average lat/lng)
          const latitudes = response.data.map((acc) => acc.location?.lat || 0); // Assuming location has lat and lng
          const longitudes = response.data.map((acc) => acc.location?.lng || 0);

          const avgLat = latitudes.reduce((sum, val) => sum + val, 0) / latitudes.length;
          const avgLng = longitudes.reduce((sum, val) => sum + val, 0) / longitudes.length;

          setMapCenter({ lat: avgLat, lng: avgLng });
        } else {
          // If no accommodations are found, set a default center or handle it accordingly
          console.warn('No accommodations found for destination ID:', destinationId);
          setMapCenter({ lat: 0, lng: 0 }); // Or some other reasonable default
        }

      } catch (err) {
        setError(`Failed to fetch accommodations: ${err.message}`);
        console.error(err);
      }
    };

    fetchAccommodations();
  }, [destinationId]);


  const googleMapOptions = {
    zoom: 12, // Adjust as needed
    center: mapCenter,
  };


  return (
    <div>
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      <GoogleMap options={googleMapOptions}>
        {accommodations.map((accommodation) => (
          <Marker
            key={accommodation.id}
            position={{ lat: accommodation.location?.lat || 0, lng: accommodation.location?.lng || 0 }} // Assuming location data exists in the accommodation object
            title={accommodation.name}
          />
        ))}
      </GoogleMap>
    </div>
  );
};

export default MapDisplay;
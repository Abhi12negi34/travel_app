import React, { useState, useEffect } from 'react';

const ReviewList = ({ accommodationId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(`/accommodations/${accommodationId}/reviews`);
        if (!response.ok) {
          if (response.status === 404) {
            setError("Accommodation not found");
          } else {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
          setLoading(false);
          return;
        }

        const data = await response.json();
        setReviews(data);
      } catch (err) {
        setError(err.message || "An unexpected error occurred");
        console.error("Error fetching reviews:", err); 
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [accommodationId]);

  if (loading) {
    return <p>Loading reviews...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>;
  }

  if (reviews.length === 0) {
    return <p>No reviews yet for this accommodation.</p>;
  }

  return (
    <div>
      <h2>Reviews</h2>
      <ul>
        {reviews.map((review, index) => (
          <li key={index}>
            <strong>Rating:</strong> {review.rating}<br/>
            <strong>User ID:</strong> {review.userId}<br/>
            <strong>Comment:</strong> {review.comment}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ReviewList;
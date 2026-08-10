import React, { useState } from 'react';
import axios from 'axios';

const ReviewForm = ({ accommodationId }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input Validation
    if (rating < 1 || rating > 5) {
      setError('Rating must be between 1 and 5.');
      return;
    }

    if (!comment.trim()) {
      setError('Comment cannot be empty.');
      return;
    }

    // Prevent excessively long comments (e.g., limit to 500 characters)
    if (comment.length > 500) {
        setError("Comment is too long. Maximum length is 500 characters.");
        return;
    }

    try {
      const response = await axios.post('/reviews', {
        rating: rating,
        comment: comment,
        accommodationId: accommodationId,
      });

      if (response.status === 201) {
        setSuccess(response.data.message);
        setError('');
        setRating(0);
        setComment('');
      } else {
        setError('Failed to submit review.');
      }
    } catch (err) {
      if (err.response && err.response.status === 400) {
        setError(err.response.data?.message || 'Invalid input data');
      } else if (err.response && err.response.status === 401) {
          setError("Unauthenticated user");
      } else {
        setError('An error occurred while submitting the review.'); //Generic server error
      }
    }
  };

  return (
    <div>
      <h2>Submit a Review</h2>
      {success && <p style={{ color: 'green' }}>{success}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="rating">Rating (1-5):</label>
          <select
            id="rating"
            value={rating}
            onChange={(e) => setRating(parseInt(e.target.value))}
          >
            <option value={0}>Select a rating</option>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>
        </div>

        <div>
          <label htmlFor="comment">Comment:</label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <button type="submit">Submit Review</button>
      </form>
    </div>
  );
};

export default ReviewForm;
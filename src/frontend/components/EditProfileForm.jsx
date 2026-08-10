import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EditProfileForm = ({ userId }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); // Not editable in this version
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`/users/${userId}/profile`);
        if (response.status === 200) {
          setName(response.data.name);
          setEmail(response.data.email);
          setLoading(false);
        } else {
          setError('Failed to fetch profile');
          setLoading(false);
        }
      } catch (err) {
        if (err.response && err.response.status === 401) {
          setError('Unauthorized access.');
        } else if (err.response && err.response.status === 404) {
          setError('User not found.');
        } else {
          setError('An error occurred while fetching the profile.');
        }
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) {
      setError('Name is required');
      return;
    }
    
    try {
      const response = await axios.put(`/users/${userId}/profile`, { name });

      if (response.status === 200) {
        setSuccessMessage('Profile updated successfully!');
        // Optionally reset error message after successful update
        setError(null);
      } else {
        setError('Failed to update profile');
      }
    } catch (err) {
      if (err.response && err.response.status === 401) {
          setError("Unauthorized access.");
      } else if(err.response && err.response.status === 404) {
          setError('User not found.');
      } else {
        setError('An error occurred while updating the profile.');
      }

    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>Edit Profile</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" className="form-control" id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" value={email} readOnly />
        </div>

        <button type="submit" className="btn btn-primary">Update Profile</button>
      </form>
    </div>
  );
};

export default EditProfileForm;
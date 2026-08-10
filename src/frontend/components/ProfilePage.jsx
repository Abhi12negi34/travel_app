import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfilePage = ({ userId }) => {
  const [profileData, setProfileData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (userId) {
      fetchProfile();
    }
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`/users/${userId}/profile`);
      setProfileData(response.data);
      setName(response.data.name);
      setEmail(response.data.email);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('User not found');
      } else {
        setError('Failed to load profile.');
        console.error("Error fetching profile:", err);
      }
    }
  };

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleSave = async () => {
    try {
      const response = await axios.put(`/users/${userId}/profile`, { name, email });
      setProfileData(response.data); // Update profile data after save
      setEditMode(false);
      setError('');
    } catch (err) {
      if (err.response && err.response.status === 400) {
        setError('Validation failed: ' + err.response.data.message);
      } else if (err.response && err.response.status === 404) {
          setError('User not found');
      }else{
        setError('Failed to update profile.');
        console.error("Error updating profile:", err);

      }
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    setName(profileData?.name || ''); //Reset to original values
    setEmail(profileData?.email || '');
  };

  if (!profileData && !error) {
    return <div>Loading profile...</div>;
  }

  return (
    <div>
      <h2>User Profile</h2>
      {error && <div className="error">{error}</div>}
      {editMode ? (
        <form>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <button type="button" onClick={handleSave}>
            Save
          </button>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      ) : (
        <div>
          <p><strong>Name:</strong> {profileData?.name}</p>
          <p><strong>Email:</strong> {profileData?.email}</p>
          <button type="button" onClick={handleEdit}>
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
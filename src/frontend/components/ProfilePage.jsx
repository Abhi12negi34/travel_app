import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EditProfileForm from './EditProfileForm';

const ProfilePage = ({ userId }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`/users/${userId}/profile`);
        setProfile(response.data);
        setError(null); 
      } catch (err) {
        if (err.response && err.response.status === 401) {
          setError("Unauthorized access.");
        } else if (err.response && err.response.status === 404) {
          setError("User not found.");
        } else {
          setError("Failed to fetch profile.");
        }
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  const handleProfileUpdate = async (updatedData) => {
    try {
      const response = await axios.put(`/users/${userId}/profile`, updatedData);
      setProfile(response.data);
      setError(null);
    } catch (err) {
       if (err.response && err.response.status === 401) {
          setError("Unauthorized access.");
        } else if (err.response && err.response.status === 404) {
          setError("User not found.");
        } else {
          setError("Failed to update profile.");
        }
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!profile) {
    return <p>Profile not found.</p>;
  }

  return (
    <div>
      <h2>My Profile</h2>
      <p>ID: {profile.id}</p>
      <p>Name: {profile.name}</p>
      <p>Email: {profile.email}</p>
      <EditProfileForm userId={userId} initialData={profile} onUpdate={handleProfileUpdate}/>
    </div>
  );
};

export default ProfilePage;
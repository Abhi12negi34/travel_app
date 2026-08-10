import React, { useState, useEffect } from 'react';

const ProfilePage = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token'); // Retrieve token from local storage

  useEffect(() => {
    if (!token) {
      // Redirect to login if no token is found
      window.location.href = '/login';
      return;
    }

    const userId = localStorage.getItem('userId'); 

    const fetchUserProfile = async () => {
      try {
        const response = await fetch(`/users/${userId}/profile`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`, // Include token in header
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          if (response.status === 404) {
            setError('User not found');
          } else {
            throw new Error(`Failed to fetch profile: ${response.status}`);
          }
          return;
        }

        const data = await response.json();
        setUserProfile(data);
        setEmail(data.email); // Initialize email state with fetched value
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [token]);

  const handleUpdateProfile = async () => {
    try {
      const userId = localStorage.getItem('userId'); 
      const response = await fetch(`/users/${userId}/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error(`Failed to update profile: ${response.status}`);
      }

      const data = await response.json();
      setUserProfile(data); // Update user profile with the updated data
      alert('Profile updated successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!userProfile) {
    return <div>User profile not found.</div>;
  }

  return (
    <div>
      <h2>User Profile</h2>
      <p>ID: {userProfile.id}</p>
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        id="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleUpdateProfile}>Update Profile</button>
    </div>
  );
};

export default ProfilePage;
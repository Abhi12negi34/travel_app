import React, { useState } from 'react';
import axios from 'axios';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input Validation
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Invalid email format.");
        return;
    }

    setLoading(true);
    setError(null); // Clear any previous errors

    try {
      const response = await axios.post('/auth/login', { email, password });
      const token = response.data.token;

      // Store the token securely (e.g., in local storage or a cookie)
      localStorage.setItem('token', token); // Example: Local Storage

      // Redirect to profile page or handle successful login accordingly
      window.location.href = '/profile'; 

    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError('Invalid credentials.');
      } else {
        setError('An error occurred during login.');
        console.error("Login Error:", err); // Log the full error for debugging
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </div>
  );
};

export default LoginForm;
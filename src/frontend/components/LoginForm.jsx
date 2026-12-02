import React, { useState } from 'react';
import axios from 'axios';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input validation
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("Invalid email format");
        return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/auth/login', {
        email: email,
        password: password,
      });

      if (response.status === 200) {
        const token = response.data.token;
        // Store the token securely (e.g., localStorage, cookies)
        localStorage.setItem('token', token);  //Consider HttpOnly cookie for increased security
        console.log("Login successful!")

        // Redirect to a protected route or update state to reflect authentication
        window.location.href = '/'; // Replace with your desired redirect path
      } else {
        setError('Login failed.');
      }
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError('Invalid credentials.');
      } else if(err.response && err.response.status === 400){
          setError("Validation failed.");
      }
      else{
        setError('Network error or server unavailable.');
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
          {loading ? 'Logging In...' : 'Login'}
        </button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </div>
  );
};

export default LoginForm;
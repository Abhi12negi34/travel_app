import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessages, setErrorMessages] = useState({}); // Store field-level errors
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setErrorMessages({}); // Clear previous errors

    // Input validation
    if (!email || !password) {
      setErrorMessages({ email: 'Email is required', password: 'Password is required' });
      setLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setErrorMessages({ email: "Invalid email format" });
        setLoading(false);
        return;
    }

    try {
      const response = await axios.post('/users/register', {
        email,
        password,
      });

      if (response.status === 201) {
        // Registration successful - Redirect or show success message
        console.log('Registration successful:', response.data);
        alert('Registration successful! Please log in.');
        // Optionally redirect to login page: window.location.href = '/login';

      } else {
        // Handle unexpected errors from the backend
        console.error('Registration failed with status', response.status);
        setErrorMessages({ general: 'Registration failed. Please try again.' });
      }
    } catch (error) {
      if (error.response && error.response.status === 409) {
        setErrorMessages({ email: 'Email already exists' });
      } else if (error.response && error.response.status === 400) {
          // Handle field-level validation errors from backend (if available)
          if(error.response.data){
              const parsedErrors = error.response.data;
              setErrorMessages(parsedErrors); // Assuming API returns errors in this format
          } else{
             setErrorMessages({ general: 'Validation failed' });
          }

      } else {
        // Generic error handling
        console.error('Registration error:', error);
        setErrorMessages({ general: 'An unexpected error occurred.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errorMessages.email && <span className="error">{errorMessages.email}</span>}
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errorMessages.password && <span className="error">{errorMessages.password}</span>}
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
        {errorMessages.general && <p className="error">{errorMessages.general}</p>}
      </form>
    </div>
  );
};

export default RegisterForm;
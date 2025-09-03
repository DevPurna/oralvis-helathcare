// src/components/LoginPage.jsx
import React, { useState } from 'react';
import api from '../src/api';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);

      // Redirect based on role
      if (res.data.role === 'Technician') {
        navigate('/technician');
      } else if (res.data.role === 'Dentist') {
        navigate('/dentist');
      } else {
        setError('Unknown user role');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f7fa',
        padding: '1rem',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'white',
          padding: '2.5rem 3rem',
          borderRadius: '12px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '400px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <h2 style={{ textAlign: 'center', color: '#1976d2', marginBottom: '1rem' }}>
          OralVis Healthcare Login
        </h2>

        <label htmlFor="email" style={{ fontWeight: '600' }}>
          Email:
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter your email"
          style={{
            padding: '0.6rem',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '1rem',
            outlineColor: '#1976d2',
          }}
        />

        <label htmlFor="password" style={{ fontWeight: '600' }}>
          Password:
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter your password"
          style={{
            padding: '0.6rem',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '1rem',
            outlineColor: '#1976d2',
          }}
        />

        <button
          type="submit"
          style={{
            marginTop: '1rem',
            padding: '0.75rem',
            backgroundColor: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#115293')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#1976d2')}
        >
          Login
        </button>

        {error && (
          <p style={{ color: 'red', textAlign: 'center', marginTop: '0.5rem' }}>{error}</p>
        )}
      </form>
    </div>
  );
}
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AuthForm({ type, onLogin }) { // Accept the onLogin prop
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would check credentials against a backend
    // For now, we simulate success
    if (email && password) {
      alert(`${type} successful!`);
      if (type === 'login' && onLogin) {
        onLogin(); // Call the login handler from App.js
      }
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">{type === 'login' ? 'Login' : 'Sign Up'}</button>
    </form>
  );
}

export default AuthForm;
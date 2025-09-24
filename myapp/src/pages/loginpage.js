import React from 'react';
import { Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';

function LoginPage({ onLogin }) {
  return (
    <div className="page-container">
      <h2>Login</h2>
      <AuthForm type="login" onLogin={onLogin} />
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Don't have an account? <Link to="/signup">Sign up here</Link>
      </p>
    </div>
  );
}

export default LoginPage;
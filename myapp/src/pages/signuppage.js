import React from 'react';
import { Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';

function SignUpPage() {
  return (
    <div className="page-container">
      <h2>Sign Up</h2>
      <AuthForm type="signup" />
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}

export default SignUpPage;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';
import Signup from './Signup.jsx';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formData = {
      email: email,
      password: password,
    };
    
    console.log("Login form submitted:", formData);
    alert("Login form submitted! Check the console.");
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Login</h1>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="auth-button">Login</button>
      </form>
      <p className="switch-link">
        Don't have an account?
        <Link to="/signup">Signup</Link> 
      </p>
    </div>
  );
};

export default Login;
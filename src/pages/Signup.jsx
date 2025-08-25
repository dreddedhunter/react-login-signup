import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [validations, setValidations] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  useEffect(() => {
    setValidations({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      specialChar: /[!@#$%^&*]/.test(password),
    });
  }, [password]);

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const allValid = Object.values(validations).every(Boolean);

    if (!allValid) {
      alert("Password does not meet all the requirements.");
      return;
    }
    
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const formData = {
      email: email,
      password: password,
    };
    console.log("Signup form submitted:", formData);
    alert("Signup successful! Check the console.");
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Signup</h1>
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
            placeholder="Create password"
            value={password}
            onChange={handlePasswordChange}
            required
          />
        </div>

        <div className="password-validations">
          <ul>
            <li className={validations.length ? 'valid' : 'invalid'}>
              {validations.length ? '✅' : '❌'} Minimum 8 characters
            </li>
            <li className={validations.uppercase ? 'valid' : 'invalid'}>
              {validations.uppercase ? '✅' : '❌'} At least one uppercase letter
            </li>
            <li className={validations.lowercase ? 'valid' : 'invalid'}>
              {validations.lowercase ? '✅' : '❌'} At least one lowercase letter
            </li>
            <li className={validations.number ? 'valid' : 'invalid'}>
              {validations.number ? '✅' : '❌'} At least one number
            </li>
            <li className={validations.specialChar ? 'valid' : 'invalid'}>
              {validations.specialChar ? '✅' : '❌'} At least one special character (!@#$%)
            </li>
          </ul>
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="auth-button">Signup</button>
      </form>
      <p className="switch-link">
        Already have an account?
        <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Signup;
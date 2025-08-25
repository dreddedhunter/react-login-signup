import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup.jsx';
import './index.css'; 

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          {Login}
          <Route path="/" element={<Navigate to="/login" />} />
          
          {Login}
          <Route path="/login" element={<Login />} />
          
          {Signup}
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
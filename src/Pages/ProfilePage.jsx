// src/pages/ProfilePage.jsx
import React from 'react';
import { useAuth } from './context/AuthContext';

const ProfilePage = () => {
  const { user, logout } = useAuth();

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h2>Your Profile</h2>
        
        <div className="profile-info">
          <div className="info-item">
            <label>Name:</label>
            <span>{user?.fullName}</span>
          </div>
          
          <div className="info-item">
            <label>Email:</label>
            <span>{user?.email}</span>
          </div>
        </div>
        
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
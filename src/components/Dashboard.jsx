import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-content">
          <h1 className="nav-logo">Together</h1>
          <div className="nav-user">
            <span>Welcome, {user?.name || user?.username || user?.email || 'User'}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <h2>Welcome to Together!</h2>
          <p className="dashboard-subtitle">
            You're successfully logged in. Start connecting with your friends!
          </p>
          
          <div className="dashboard-cards">
            <div 
              className="dashboard-card" 
              onClick={() => navigate('/eat-together')}
              style={{ cursor: 'pointer' }}
            >
              <h3>Eat together</h3>
              <p>Manage your eat together information</p>
            </div>
            <div className="dashboard-card">
              <h3>Approval request</h3>
              <p>Approval/Cancel request </p>
            </div>
            <div 
              className="dashboard-card" 
              onClick={() => navigate('/system-config')}
              style={{ cursor: 'pointer' }}
            >
              <h3>System config</h3>
              <p>Manage meals and system settings</p>
            </div>
          </div>

          {/* <div className="user-info">
            <h3>Your Information</h3>
            <p><strong>Name:</strong> {user?.name || 'N/A'}</p>
            <p><strong>Username:</strong> {user?.username || 'N/A'}</p>
            <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
          </div> */}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;


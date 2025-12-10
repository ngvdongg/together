import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import './EatTogether.css';

const EatTogether = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedRoom, setSelectedRoom] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };
const items = [
  {
    key: 'sub1',
    label: 'Navigation One',
    icon: <MailOutlined />,
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '1', label: 'Option 1' },
          { key: '2', label: 'Option 2' },
        ],
      },
      {
        key: 'g2',
        label: 'Item 2',
        type: 'group',
        children: [
          { key: '3', label: 'Option 3' },
          { key: '4', label: 'Option 4' },
        ],
      },
    ],
  },
  {
    key: 'sub2',
    label: 'Navigation Two',
    icon: <AppstoreOutlined />,
    children: [
      { key: '5', label: 'Option 5' },
      { key: '6', label: 'Option 6' },
      {
        key: 'sub3',
        label: 'Submenu',
        children: [
          { key: '7', label: 'Option 7' },
          { key: '8', label: 'Option 8' },
        ],
      },
    ],
  },
  {
    type: 'divider',
  },
  {
    key: 'sub4',
    label: 'Navigation Three',
    icon: <SettingOutlined />,
    children: [
      { key: '9', label: 'Option 9' },
      { key: '10', label: 'Option 10' },
      { key: '11', label: 'Option 11' },
      { key: '12', label: 'Option 12' },
    ],
  },
  {
    key: 'grp',
    label: 'Group',
    type: 'group',
    children: [
      { key: '13', label: 'Option 13' },
      { key: '14', label: 'Option 14' },
    ],
  },
];

  const onClick = e => {

    console.log('click ', e);
  };

  return (
    
    <div className="eat-together-container">
      <nav className="eat-together-nav">
        <div className="nav-content">
          <div className="nav-left">
            <button onClick={handleBackToDashboard} className="back-button">
              ← Back to Dashboard
            </button>
            <h1 className="nav-logo">Together - Eat Together</h1>
          </div>
          <div className="nav-user">
            <span>Welcome, {user?.name || user?.username || user?.email || 'User'}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </nav>
      {
        // <Menu
        //   onClick={onClick}
        //   style={{ width: 256 }}
        //   defaultSelectedKeys={['1']}
        //   defaultOpenKeys={['sub1']}
        //   mode="inline"
        //   items={items}
        // />

        
      }

      {/* <main className="eat-together-main">
        <div className="eat-together-layout">
          <div className="eat-together-sidebar">
            <FoodRoomList 
              onRoomSelect={handleRoomSelect}
              selectedRoom={selectedRoom}
            />
          </div>
          <div className="eat-together-content">
            {selectedRoom ? (
              <FoodRoomDetails room={selectedRoom} />
            ) : (
              <div className="no-room-selected">
                <p>Please select a food room from the list to view details</p>
              </div>
            )}
          </div>
        </div>
      </main> */}
    </div>
  );
};

export default EatTogether;


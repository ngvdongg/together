import React, { useState, useEffect } from 'react';
import './FoodRoomList.css';

const FoodRoomList = ({ onRoomSelect, selectedRoom }) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data - Replace with API call in production
  useEffect(() => {
    // Simulate API call
    const fetchRooms = async () => {
      setLoading(true);
      // Mock data
      const mockRooms = [
        {
          id: 1,
          name: 'Room 1 - Lunch Group',
          createdAt: '2025-01-15',
          memberCount: 5,
          totalDebt: 5000000,
        },
        {
          id: 2,
          name: 'Room 2 - Dinner Club',
          createdAt: '2025-01-20',
          memberCount: 8,
          totalDebt: 12000000,
        },
        {
          id: 3,
          name: 'Room 3 - Weekend Brunch',
          createdAt: '2025-02-01',
          memberCount: 4,
          totalDebt: 3000000,
        },
      ];
      
      setTimeout(() => {
        setRooms(mockRooms);
        setLoading(false);
        // Auto-select first room if available and no room is selected
        if (mockRooms.length > 0 && !selectedRoom) {
          onRoomSelect(mockRooms[0]);
        }
      }, 500);
    };

    fetchRooms();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRoomClick = (room) => {
    onRoomSelect(room);
  };

  if (loading) {
    return (
      <div className="food-room-list">
        <div className="food-room-list-header">
          <h2>Food Rooms</h2>
        </div>
        <div className="loading">Loading rooms...</div>
      </div>
    );
  }

  return (
    <div className="food-room-list">
      <div className="food-room-list-header">
        <h2>Food Rooms</h2>
        <button className="add-room-button">+ Add Room</button>
      </div>
      <div className="food-room-list-items">
        {rooms.length === 0 ? (
          <div className="no-rooms">No food rooms found</div>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              className={`food-room-item ${selectedRoom?.id === room.id ? 'active' : ''}`}
              onClick={() => handleRoomClick(room)}
            >
              <div className="room-name">{room.name}</div>
              <div className="room-info">
                <span className="room-members">{room.memberCount} members</span>
                <span className="room-date">{room.createdAt}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FoodRoomList;


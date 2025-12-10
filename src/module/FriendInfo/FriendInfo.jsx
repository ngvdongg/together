import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './FriendInfo.css';

const FriendInfo = () => {
  const { friendName, roomId } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [friendData, setFriendData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [month, setMonth] = useState('2025-11');

  useEffect(() => {
    fetchFriendData();
  }, [friendName, roomId, month]);

  const fetchFriendData = async () => {
    setLoading(true);
    // Mock data - Replace with API call in production
    // Generate days of data for the selected month
    const year = parseInt(month.split('-')[0]);
    const monthNum = parseInt(month.split('-')[1]);
    const daysInMonth = new Date(year, monthNum, 0).getDate();
    
    const mockData = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(monthNum).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      // Generate random food items for some days
      const foodItems = [];
      // Simple deterministic pattern based on day for consistency
      const hasFood = (day % 3 !== 0) || (day === 3 || day === 6); // Most days have food
      
      if (hasFood) {
        const foodOptions = [
          { name: 'Bun cha', price: 35000 },
          { name: 'Tra sua', price: 40000 },
          { name: 'Com tam', price: 45000 },
          { name: 'Pho', price: 50000 },
          { name: 'Banh mi', price: 25000 },
          { name: 'Cafe', price: 20000 },
          { name: 'Nuoc ngot', price: 15000 },
        ];
        
        // Select 1-2 items based on day pattern
        const numItems = (day % 5 === 0) ? 2 : 1;
        const startIndex = (day % foodOptions.length);
        
        for (let i = 0; i < numItems; i++) {
          const index = (startIndex + i) % foodOptions.length;
          foodItems.push(foodOptions[index]);
        }
      }
      
      mockData.push({
        day: day,
        date: dateStr,
        feeByDays: foodItems,
        note: day % 7 === 0 ? 'Weekend special' : (day === 1 ? 'First day of month' : ''),
      });
    }

    setTimeout(() => {
      setFriendData(mockData);
      setLoading(false);
    }, 300);
  };

  const handleBack = () => {
    navigate(`/eat-together`);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatFeeByDays = (feeItems) => {
    if (!feeItems || feeItems.length === 0) {
      return '-';
    }
    // Format as "Bun cha: 35000, Tra sua: 40000" (no currency symbol, just numbers)
    return feeItems.map(item => `${item.name}: ${item.price}`).join(', ');
  };

  const calculateDailyTotal = (feeItems) => {
    if (!feeItems || feeItems.length === 0) {
      return 0;
    }
    return feeItems.reduce((sum, item) => sum + item.price, 0);
  };

  const calculateMonthlyTotal = () => {
    return friendData.reduce((sum, day) => sum + calculateDailyTotal(day.feeByDays), 0);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  return (
    <div className="friend-info-container">
      {/* <nav className="friend-info-nav">
        <div className="nav-content">
          <div className="nav-left">
            <button onClick={handleBack} className="back-button">
              ← Back to Eat Together
            </button>
            <h1 className="nav-logo">Friend Info - {friendName}</h1>
          </div>
          <div className="nav-user">
            <span>Welcome, {user?.name || user?.username || user?.email || 'User'}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </nav> */}

      <main className="friend-info-main">
        <div className="friend-info-content">
          <div className="friend-info-header">
            <h2>Eat Together Friend Info</h2>
            <div className="month-selector">
              <label>Month: </label>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="month-input"
              />
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading friend data...</div>
          ) : (
            <div className="friend-info-table-container">
              <table className="friend-info-table">
                <thead>
                  <tr>
                    <th>Days</th>
                    <th>Fee by days</th>
                    <th>Note</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {friendData.map((dayData) => {
                    const dailyTotal = calculateDailyTotal(dayData.feeByDays);
                    return (
                      <tr key={dayData.day}>
                        <td>{dayData.date}</td>
                        <td className="fee-by-days-cell">
                          {formatFeeByDays(dayData.feeByDays)}
                        </td>
                        <td>{dayData.note || '-'}</td>
                        <td className="daily-total">
                          {dailyTotal > 0 ? formatCurrency(dailyTotal) : '-'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan="3" className="total-label">
                      <strong>Monthly Total</strong>
                    </td>
                    <td className="monthly-total">
                      <strong>{formatCurrency(calculateMonthlyTotal())}</strong>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FriendInfo;


import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './PaymentMealDiffPrice.css';

const PaymentMealDiffPrice = () => {
  const { roomId } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [meals, setMeals] = useState([]);
  const [selectedFriend, setSelectedFriend] = useState('');
  const [mealPrices, setMealPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchData();
  }, [roomId]);

  const fetchData = async () => {
    setLoading(true);
    
    // Fetch room members - Mock data (replace with API call)
    const mockMembers = [
      {
        id: 1,
        stt: 1,
        friend: 'thuonghth',
        dayJoin: '2025-11-09',
        status: 'active',
        totalDebt: 1000000,
      },
      {
        id: 2,
        stt: 2,
        friend: 'nguyenvana',
        dayJoin: '2025-11-10',
        status: 'active',
        totalDebt: 1500000,
      },
      {
        id: 3,
        stt: 3,
        friend: 'tranvanb',
        dayJoin: '2025-11-11',
        status: 'active',
        totalDebt: 800000,
      },
    ];

    // Fetch meals for today - Mock data (replace with API call)
    const today = new Date().toISOString().split('T')[0];
    const mockMeals = [
      {
        id: 1,
        stt: 1,
        mealsName: 'Bun cha',
        restaurant: 'Quan Bun Cha Hang Manh',
        price: 0, // Will be input by user
      },
      {
        id: 2,
        stt: 2,
        mealsName: 'Pho Bo',
        restaurant: 'Pho Gia Truyen',
        price: 0,
      },
      {
        id: 3,
        stt: 3,
        mealsName: 'Com tam',
        restaurant: 'Com Tam Ba Ghien',
        price: 0,
      },
      {
        id: 4,
        stt: 4,
        mealsName: 'Banh mi',
        restaurant: 'Banh Mi Phuong',
        price: 0,
      },
    ];

    setTimeout(() => {
      setMembers(mockMembers);
      setMeals(mockMeals);
      
      // Initialize meal prices
      const initialPrices = {};
      mockMeals.forEach(meal => {
        initialPrices[meal.id] = '';
      });
      setMealPrices(initialPrices);
      
      setLoading(false);
    }, 300);
  };

  const handleFriendChange = (e) => {
    const friendId = e.target.value;
    setSelectedFriend(friendId);
    if (errors.selectedFriend) {
      setErrors({ ...errors, selectedFriend: '' });
    }
    // Reset meal prices when friend changes
    const resetPrices = {};
    meals.forEach(meal => {
      resetPrices[meal.id] = '';
    });
    setMealPrices(resetPrices);
  };

  const handlePriceChange = (mealId, value) => {
    setMealPrices({
      ...mealPrices,
      [mealId]: value === '' ? '' : parseFloat(value) || 0,
    });
  };

  const handleSave = () => {
    // Validation
    const newErrors = {};
    
    if (!selectedFriend) {
      newErrors.selectedFriend = 'Please select a friend';
    }
    
    // Check if at least one meal has a price
    const hasPrice = Object.values(mealPrices).some(price => price > 0);
    if (!hasPrice) {
      newErrors.mealPrices = 'Please enter at least one meal price';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Prepare payment data
    const paymentData = {
      friendId: selectedFriend,
      friendName: members.find(m => m.id.toString() === selectedFriend)?.friend || '',
      meals: meals.map(meal => ({
        id: meal.id,
        mealsName: meal.mealsName,
        price: mealPrices[meal.id] || 0,
      })).filter(meal => meal.price > 0),
      totalAmount: Object.values(mealPrices).reduce((sum, price) => sum + (parseFloat(price) || 0), 0),
      paymentDate: new Date().toISOString().split('T')[0],
    };

    // Save payment (replace with API call)
    console.log('Payment saved:', paymentData);
    
    // Navigate back to room view
    navigate(`/eat-together`);
  };

  const handleCancel = () => {
    navigate(`/eat-together`);
  };

  const handleBack = () => {
    navigate(`/eat-together`);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatCurrency = (amount) => {
    if (!amount || amount === 0) return '';
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const calculateTotal = () => {
    return Object.values(mealPrices).reduce((sum, price) => sum + (parseFloat(price) || 0), 0);
  };

  return (
    <div className="payment-meal-diff-price-container">
      <nav className="payment-meal-diff-price-nav">
        <div className="nav-content">
          <div className="nav-left">
            <button onClick={handleBack} className="back-button">
              ← Back to Eat Together
            </button>
            <h1 className="nav-logo">Add payment meal for each friend</h1>
          </div>
          <div className="nav-user">
            <span>Welcome, {user?.name || user?.username || user?.email || 'User'}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="payment-meal-diff-price-main">
        <div className="payment-meal-diff-price-content">
          <div className="friend-select-section">
            <label htmlFor="selectedFriend">
              Friend Name <span className="required">*</span>
            </label>
            <select
              id="selectedFriend"
              value={selectedFriend}
              onChange={handleFriendChange}
              className={errors.selectedFriend ? 'error' : ''}
            >
              <option value="">-- Select a friend --</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.friend}
                </option>
              ))}
            </select>
            {errors.selectedFriend && (
              <span className="error-message">{errors.selectedFriend}</span>
            )}
          </div>

          <div className="meals-list-section">
            <h3>List meals today</h3>
            {loading ? (
              <div className="loading">Loading meals...</div>
            ) : (
              <>
                <div className="meals-table-container">
                  <table className="meals-table">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Meals name</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {meals.length === 0 ? (
                        <tr>
                          <td colSpan="3" className="no-data">
                            No meals found for today
                          </td>
                        </tr>
                      ) : (
                        meals.map((meal) => (
                          <tr key={meal.id}>
                            <td>{meal.stt}</td>
                            <td>{meal.mealsName}</td>
                            <td>
                              <input
                                type="number"
                                value={mealPrices[meal.id] || ''}
                                onChange={(e) => handlePriceChange(meal.id, e.target.value)}
                                placeholder="0"
                                min="0"
                                step="1000"
                                className="price-input"
                              />
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                    {meals.length > 0 && (
                      <tfoot>
                        <tr>
                          <td colSpan="2" className="total-label">
                            <strong>Total</strong>
                          </td>
                          <td className="total-amount">
                            <strong>{formatCurrency(calculateTotal()) || '0 VND'}</strong>
                          </td>
                        </tr>
                      </tfoot>
                    )}
                  </table>
                </div>
                {errors.mealPrices && (
                  <span className="error-message">{errors.mealPrices}</span>
                )}
              </>
            )}
          </div>

          <div className="action-buttons">
            <button className="cancel-button" onClick={handleCancel}>
              Cancel
            </button>
            <button className="save-button" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PaymentMealDiffPrice;


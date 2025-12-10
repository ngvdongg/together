import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AddFriendModal from './AddFriendModal';
import PaymentMealModal from './PaymentMealModal';
import './FoodRoomDetails.css';

const FoodRoomDetails = ({ room }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddFriendModalOpen, setIsAddFriendModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Mock data - Replace with API call in production
  useEffect(() => {
    const fetchRoomDetails = async () => {
      setLoading(true);
      // Mock data based on room ID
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
        {
          id: 4,
          stt: 4,
          friend: 'lethic',
          dayJoin: '2025-11-12',
          status: 'inactive',
          totalDebt: 500000,
        },
        {
          id: 5,
          stt: 5,
          friend: 'phamvand',
          dayJoin: '2025-11-13',
          status: 'active',
          totalDebt: 2000000,
        },
      ];

      setTimeout(() => {
        setMembers(mockMembers);
        setLoading(false);
      }, 300);
    };

    if (room) {
      fetchRoomDetails();
    }
  }, [room]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    return (
      <span className={`status-badge status-${status}`}>
        {status}
      </span>
    );
  };

  const handleFriendClick = (friendName) => {
    navigate(`/eat-together/room/${room?.id}/friend/${friendName}`);
  };

  const handleAddFriend = () => {
    setIsAddFriendModalOpen(true);
  };

  const handlePaymentMeal = () => {
    setIsPaymentModalOpen(true);
  };

  const handlePaymentMealDiffPrice = () => {
    navigate(`/eat-together/room/${room?.id}/payment-diff-price`);
  };

  const handleSaveFriend = (friendData) => {
    // Get the current date as day join
    const today = new Date();
    const dayJoin = today.toISOString().split('T')[0];

    // Create new member with unique ID
    const newId = members.length > 0 
      ? Math.max(...members.map(m => m.id)) + 1 
      : 1;
    
    const newMember = {
      id: newId,
      stt: members.length + 1,
      friend: friendData.friendName,
      dayJoin: dayJoin,
      status: 'active',
      totalDebt: friendData.totalDebt || 0,
    };

    // Add to members list
    setMembers([...members, newMember]);
  };

  const handleSavePayment = (paymentData) => {
    // Handle payment save logic here
    // This could update member debts, create payment records, etc.
    console.log('Payment saved:', paymentData);
    
    // Example: Update member's total debt if payer is a friend
    if (paymentData.payerType === 'friend') {
      setMembers(members.map(member => {
        if (member.friend === paymentData.payerName) {
          // You might want to add to debt or subtract based on business logic
          return { ...member, totalDebt: member.totalDebt + paymentData.totalBill };
        }
        return member;
      }));
    }
    
    // In a real application, you would:
    // 1. Call API to save payment
    // 2. Update all members' debts based on the payment
    // 3. Refresh the room data
  };

  if (!room) {
    return null;
  }

  return (
    <div className="food-room-details">
      <div className="food-room-details-header">
        <div>
          <h2>{room.name}</h2>
          <div className="room-metadata">
            <span>Created: {room.createdAt}</span>
            <span>Members: {members.length}</span>
          </div>
        </div>
        <div className="room-actions">
          <button className="payment-meal-button" onClick={handlePaymentMeal}>
            Payment Meal Same Price
          </button>
          <button className="payment-meal-diff-button" onClick={handlePaymentMealDiffPrice}>
            Payment Meal Diff Price
          </button>
          <button className="add-friend-button" onClick={handleAddFriend}>
            + Add Friend
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading room details...</div>
      ) : (
        <div className="food-room-table-container">
          <table className="food-room-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Friend</th>
                <th>Day Join</th>
                <th>Status</th>
                <th>Total Debt</th>
              </tr>
            </thead>
            <tbody>
              {members.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-data">
                    No members found in this room
                  </td>
                </tr>
              ) : (
                members.map((member) => (
                  <tr key={member.id}>
                    <td>{member.stt}</td>
                    <td>
                      <span 
                        className="friend-name-link"
                        onClick={() => handleFriendClick(member.friend)}
                      >
                        {member.friend}
                      </span>
                    </td>
                    <td>{member.dayJoin}</td>
                    <td>{getStatusBadge(member.status)}</td>
                    <td className="debt-amount">{formatCurrency(member.totalDebt)}</td>
                  </tr>
                ))
              )}
            </tbody>
            {members.length > 0 && (
              <tfoot>
                <tr>
                  <td colSpan="4" className="total-label">
                    <strong>Total</strong>
                  </td>
                  <td className="total-amount">
                    <strong>
                      {formatCurrency(
                        members.reduce((sum, member) => sum + member.totalDebt, 0)
                      )}
                    </strong>
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      )}

      <AddFriendModal
        isOpen={isAddFriendModalOpen}
        onClose={() => setIsAddFriendModalOpen(false)}
        onSave={handleSaveFriend}
      />

      <PaymentMealModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSave={handleSavePayment}
        members={members}
        roomOwner={user?.name || user?.username || user?.email || 'Owner'}
      />
    </div>
  );
};

export default FoodRoomDetails;


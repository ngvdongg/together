import React, { useState, useEffect } from 'react';
import './PaymentMealModal.css';

const PaymentMealModal = ({ isOpen, onClose, onSave, members, roomOwner }) => {
  const [ownerRoom, setOwnerRoom] = useState(true);
  const [othersFriend, setOthersFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState('');
  const [totalBill, setTotalBill] = useState('');
  const [daysPayment, setDaysPayment] = useState('');
  const [errors, setErrors] = useState({});

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      const today = new Date().toISOString().split('T')[0];
      setOwnerRoom(true);
      setOthersFriend(false);
      setSelectedFriend('');
      setTotalBill('');
      setDaysPayment(today);
      setErrors({});
    }
  }, [isOpen]);

  const handleOwnerRoomChange = (e) => {
    const checked = e.target.checked;
    setOwnerRoom(checked);
    if (checked) {
      setOthersFriend(false);
      setSelectedFriend('');
      if (errors.selectedFriend) {
        setErrors({ ...errors, selectedFriend: '' });
      }
    }
  };

  const handleOthersFriendChange = (e) => {
    const checked = e.target.checked;
    setOthersFriend(checked);
    if (checked) {
      setOwnerRoom(false);
    } else {
      setSelectedFriend('');
      if (errors.selectedFriend) {
        setErrors({ ...errors, selectedFriend: '' });
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    
    if (!ownerRoom && !othersFriend) {
      newErrors.payer = 'Please select who is paying (Owner room or Others friend)';
    }
    
    if (othersFriend && !selectedFriend) {
      newErrors.selectedFriend = 'Please select a friend';
    }
    
    if (!totalBill || parseFloat(totalBill) <= 0) {
      newErrors.totalBill = 'Total bill must be greater than 0';
    }
    
    if (!daysPayment) {
      newErrors.daysPayment = 'Days payment is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Prepare payment data
    const paymentData = {
      payerType: ownerRoom ? 'owner' : 'friend',
      payerName: ownerRoom ? (roomOwner || 'Owner') : selectedFriend,
      totalBill: parseFloat(totalBill),
      daysPayment: daysPayment,
    };

    // Save the payment
    onSave(paymentData);

    // Reset form
    setOwnerRoom(true);
    setOthersFriend(false);
    setSelectedFriend('');
    setTotalBill('');
    setDaysPayment('');
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    setOwnerRoom(true);
    setOthersFriend(false);
    setSelectedFriend('');
    setTotalBill('');
    setDaysPayment('');
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  // Get today's date in YYYY-MM-DD format for max date
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content payment-meal-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Payment Meal Same Price</h2>
          <button className="modal-close-button" onClick={handleClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label className="checkbox-group-label">Friend Pay</label>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={ownerRoom}
                  onChange={handleOwnerRoomChange}
                />
                <span>Owner room</span>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={othersFriend}
                  onChange={handleOthersFriendChange}
                />
                <span>Others friend</span>
              </label>
            </div>
            {errors.payer && (
              <span className="error-message">{errors.payer}</span>
            )}
          </div>

          {othersFriend && (
            <div className="form-group">
              <label htmlFor="selectedFriend">
                Select Friend <span className="required">*</span>
              </label>
              {!members || members.length === 0 ? (
                <div className="no-friends-message">
                  No friends available in this room. Please add friends first.
                </div>
              ) : (
                <>
                  <select
                    id="selectedFriend"
                    value={selectedFriend}
                    onChange={(e) => {
                      setSelectedFriend(e.target.value);
                      if (errors.selectedFriend) {
                        setErrors({ ...errors, selectedFriend: '' });
                      }
                    }}
                    className={errors.selectedFriend ? 'error' : ''}
                  >
                    <option value="">-- Select a friend --</option>
                    {members.map((member) => (
                      <option key={member.id} value={member.friend}>
                        {member.friend}
                      </option>
                    ))}
                  </select>
                  {errors.selectedFriend && (
                    <span className="error-message">{errors.selectedFriend}</span>
                  )}
                </>
              )}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="totalBill">
              Total Bill <span className="required">*</span>
            </label>
            <input
              type="number"
              id="totalBill"
              value={totalBill}
              onChange={(e) => {
                setTotalBill(e.target.value);
                if (errors.totalBill) {
                  setErrors({ ...errors, totalBill: '' });
                }
              }}
              placeholder="Enter total bill amount"
              min="0"
              step="1000"
              className={errors.totalBill ? 'error' : ''}
            />
            {errors.totalBill && (
              <span className="error-message">{errors.totalBill}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="daysPayment">
              Days Payment <span className="required">*</span>
            </label>
            <input
              type="date"
              id="daysPayment"
              value={daysPayment}
              onChange={(e) => {
                setDaysPayment(e.target.value);
                if (errors.daysPayment) {
                  setErrors({ ...errors, daysPayment: '' });
                }
              }}
              max={today}
              className={errors.daysPayment ? 'error' : ''}
            />
            {errors.daysPayment && (
              <span className="error-message">{errors.daysPayment}</span>
            )}
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="save-button">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentMealModal;


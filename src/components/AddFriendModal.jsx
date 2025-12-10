import React, { useState } from 'react';
import './AddFriendModal.css';

const AddFriendModal = ({ isOpen, onClose, onSave }) => {
  const [friendName, setFriendName] = useState('');
  const [totalDebt, setTotalDebt] = useState(0);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    if (!friendName.trim()) {
      newErrors.friendName = 'Friend name is required';
    }
    if (totalDebt < 0) {
      newErrors.totalDebt = 'Total debt must be greater than or equal to 0';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save the new friend
    onSave({
      friendName: friendName.trim(),
      totalDebt: parseFloat(totalDebt) || 0,
    });

    // Reset form
    setFriendName('');
    setTotalDebt(0);
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    setFriendName('');
    setTotalDebt(0);
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Friend</h2>
          <button className="modal-close-button" onClick={handleClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="friendName">
              Friend Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="friendName"
              value={friendName}
              onChange={(e) => {
                setFriendName(e.target.value);
                if (errors.friendName) {
                  setErrors({ ...errors, friendName: '' });
                }
              }}
              placeholder="Enter friend name"
              className={errors.friendName ? 'error' : ''}
            />
            {errors.friendName && (
              <span className="error-message">{errors.friendName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="totalDebt">Total Debt</label>
            <input
              type="number"
              id="totalDebt"
              value={totalDebt || ''}
              onChange={(e) => {
                const inputValue = e.target.value;
                if (inputValue === '') {
                  setTotalDebt(0);
                } else {
                  const numValue = parseFloat(inputValue);
                  if (!isNaN(numValue) && numValue >= 0) {
                    setTotalDebt(numValue);
                  }
                }
                if (errors.totalDebt) {
                  setErrors({ ...errors, totalDebt: '' });
                }
              }}
              placeholder="0"
              min="0"
              step="1000"
              className={errors.totalDebt ? 'error' : ''}
            />
            {errors.totalDebt && (
              <span className="error-message">{errors.totalDebt}</span>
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

export default AddFriendModal;


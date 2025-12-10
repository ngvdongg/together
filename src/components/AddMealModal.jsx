import React, { useState, useEffect } from 'react';
import './AddMealModal.css';

const AddMealModal = ({ isOpen, onClose, onSave }) => {
  const [mealsName, setMealsName] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [errors, setErrors] = useState({});

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setMealsName('');
      setRestaurant('');
      setErrors({});
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    if (!mealsName.trim()) {
      newErrors.mealsName = 'Meals name is required';
    }
    if (!restaurant.trim()) {
      newErrors.restaurant = 'Restaurant is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save the new meal
    onSave({
      mealsName: mealsName.trim(),
      restaurant: restaurant.trim(),
    });

    // Reset form
    setMealsName('');
    setRestaurant('');
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    setMealsName('');
    setRestaurant('');
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content add-meal-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Meals</h2>
          <button className="modal-close-button" onClick={handleClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="mealsName">
              Meals Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="mealsName"
              value={mealsName}
              onChange={(e) => {
                setMealsName(e.target.value);
                if (errors.mealsName) {
                  setErrors({ ...errors, mealsName: '' });
                }
              }}
              placeholder="Enter meals name"
              className={errors.mealsName ? 'error' : ''}
            />
            {errors.mealsName && (
              <span className="error-message">{errors.mealsName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="restaurant">
              Restaurant <span className="required">*</span>
            </label>
            <input
              type="text"
              id="restaurant"
              value={restaurant}
              onChange={(e) => {
                setRestaurant(e.target.value);
                if (errors.restaurant) {
                  setErrors({ ...errors, restaurant: '' });
                }
              }}
              placeholder="Enter restaurant name"
              className={errors.restaurant ? 'error' : ''}
            />
            {errors.restaurant && (
              <span className="error-message">{errors.restaurant}</span>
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

export default AddMealModal;


// src/components/PaymentForm.jsx
import React from 'react';

const PaymentForm = ({ formData, errors, onChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  return (
    <fieldset>
      <legend>Payment Information</legend>
      
      <div className="form-group">
        <label htmlFor="cardNumber">Card Number</label>
        <input
          type="text"
          id="cardNumber"
          name="cardNumber"
          value={formData.cardNumber}
          onChange={handleChange}
          placeholder="1234 5678 9012 3456"
          className={errors.cardNumber ? 'error' : ''}
        />
        {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="expiry">Expiry Date</label>
          <input
            type="text"
            id="expiry"
            name="expiry"
            value={formData.expiry}
            onChange={handleChange}
            placeholder="MM/YY"
            className={errors.expiry ? 'error' : ''}
          />
          {errors.expiry && <span className="error-text">{errors.expiry}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="cvv">CVV</label>
          <input
            type="text"
            id="cvv"
            name="cvv"
            value={formData.cvv}
            onChange={handleChange}
            placeholder="123"
            className={errors.cvv ? 'error' : ''}
          />
          {errors.cvv && <span className="error-text">{errors.cvv}</span>}
        </div>
      </div>
      
      <div className="form-group">
        <label htmlFor="cardName">Name on Card</label>
        <input
          type="text"
          id="cardName"
          name="cardName"
          value={formData.cardName}
          onChange={handleChange}
          className={errors.cardName ? 'error' : ''}
        />
        {errors.cardName && <span className="error-text">{errors.cardName}</span>}
      </div>
    </fieldset>
  );
};

export default PaymentForm;
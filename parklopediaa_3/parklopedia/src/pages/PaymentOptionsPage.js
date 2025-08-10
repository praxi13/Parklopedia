import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PaymentOptionsPage.css';

const PaymentOptionsPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const booking = state?.booking;

  const handlePayment = (method) => {
    // Add payment processing logic here
    navigate('/booking-confirmation', { 
      state: { 
        booking,
        paymentMethod: method 
      } 
    });
  };

  return (
    <div className="payment-options-page">
      <h2>Select Payment Method</h2>
      <div className="payment-cards">
        <div className="payment-card" onClick={() => handlePayment('upi')}>
          <h3>UPI</h3>
          <p>Pay using any UPI ID</p>
        </div>
        
        <div className="payment-card" onClick={() => handlePayment('credit-card')}>
          <h3>Credit/Debit Card</h3>
          <p>Secure card payment</p>
        </div>
        
        <div className="payment-card" onClick={() => handlePayment('net-banking')}>
          <h3>Net Banking</h3>
          <p>Instant bank transfer</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentOptionsPage;
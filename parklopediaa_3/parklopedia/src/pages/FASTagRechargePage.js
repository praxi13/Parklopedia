import React, { useState } from 'react';
import './FASTagRechargePage.css';

export default function FASTagRechargePage() {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const handleRecharge = (e) => {
    e.preventDefault();
    if (!vehicleNumber || !amount) {
      setMessage('Please enter both vehicle number and amount.');
      return;
    }
    if (isNaN(amount) || Number(amount) <= 0) {
      setMessage('Please enter a valid positive amount.');
      return;
    }
    // Simulate recharge process
    setMessage(`FASTag recharge of ₹${amount} for vehicle ${vehicleNumber} successful!`);
    setVehicleNumber('');
    setAmount('');
  };

  return (
    <div className="fastag-recharge-page">
      <h2>FASTag Recharge</h2>
      <form onSubmit={handleRecharge} className="recharge-form">
        <label>
          Vehicle Number:
          <input
            type="text"
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
            placeholder="Enter vehicle number"
          />
        </label>
        <label>
          Recharge Amount (₹):
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
          />
        </label>
        <button type="submit" className="btn primary">Recharge</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

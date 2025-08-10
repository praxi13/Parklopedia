import React, { useState } from 'react';
import './VehicleRegistrationPage.css';

export default function VehicleRegistrationPage() {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('Car');
  const [ownerName, setOwnerName] = useState('');
  const [message, setMessage] = useState('');

  const vehicleTypes = ['Car', 'Bike', 'Truck', 'Bus', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!vehicleNumber || !ownerName) {
      setMessage('Please fill in all required fields.');
      return;
    }
    // Simulate registration process
    setMessage(`Vehicle ${vehicleNumber} (${vehicleType}) registered successfully for owner ${ownerName}.`);
    setVehicleNumber('');
    setVehicleType('Car');
    setOwnerName('');
  };

  return (
    <div className="vehicle-registration-page">
      <h2>Vehicle Registration</h2>
      <form onSubmit={handleSubmit} className="registration-form">
        <label>
          Vehicle Number:
          <input
            type="text"
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
            placeholder="Enter vehicle number"
            required
          />
        </label>
        <label>
          Vehicle Type:
          <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
            {vehicleTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
        <label>
          Owner Name:
          <input
            type="text"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="Enter owner name"
            required
          />
        </label>
        <button type="submit" className="btn primary">Register Vehicle</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

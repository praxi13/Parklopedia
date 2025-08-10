import React, { useState } from 'react';
import './ParkingLocationPage.css';

const locations = ['Downtown', 'Airport', 'Mall', 'Stadium'];

const ParkingLocationPage = () => {
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  // Placeholder data for available slots
  const slots = {
    Downtown: 12,
    Airport: 5,
    Mall: 8,
    Stadium: 3,
  };

  return (
    <div className="parking-location-page">
      <h2>Parking Location</h2>
      <label>
        Select Location:
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </label>
      <div className="availability-info">
        <p>Available Slots in {selectedLocation}: <strong>{slots[selectedLocation]}</strong></p>
      </div>
    </div>
  );
};

export default ParkingLocationPage;

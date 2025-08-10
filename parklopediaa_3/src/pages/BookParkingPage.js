import React, { useState } from 'react';

export default function BookParkingPage() {
  const [selectedLocation, setSelectedLocation] = useState("Law garden");

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
  };

  return (
    <div>
      <h1>Book Parking</h1>
      <label htmlFor="parking-location">Select Parking Location:</label>
      <select
        id="parking-location"
        value={selectedLocation}
        onChange={handleLocationChange}
      >
        <option value="Law garden">Law garden</option>
        <option value="SG Highway">SG Highway</option>
        <option value="Navrangpura">Navrangpura</option>
      </select>
      {/* You can add more booking form fields here */}
      <div style={{ marginTop: "1.5rem" }}>
        <strong>Selected Location:</strong> {selectedLocation}
      </div>
    </div>
  );
}
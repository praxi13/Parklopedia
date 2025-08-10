import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BookingFormPage.css';

const BookingFormPage = () => {
  const [bookingDetails, setBookingDetails] = useState({
    date: '',
    time: '',
    location: '',
    vehicleType: 'Car'  // Add missing vehicle type field
  });

  // Update form validation
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bookingDetails.date || !bookingDetails.time || !bookingDetails.location) {
      alert('Please fill all required fields');
      return;
    }
    navigate('/booking-confirmation', { state: { bookingDetails } });
  };

  return (
    <div className="booking-form-page">
      <h2>New Booking</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            value={bookingDetails.date}
            onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Time:</label>
          <input
            type="time"
            value={bookingDetails.time}
            onChange={(e) => setBookingDetails({...bookingDetails, time: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Parking Location:</label>
          <input
            type="text"
            value={bookingDetails.location}
            onChange={(e) => setBookingDetails({...bookingDetails, location: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="btn primary">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookingFormPage;
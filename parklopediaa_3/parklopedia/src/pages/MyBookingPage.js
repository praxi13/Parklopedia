import React, { useState } from 'react';
import './MyBookingPage.css';

export default function MyBookingPage() {
  const initialBookings = [
    {
      id: 1,
      date: '2024-05-20',
      location: 'Law Garden Parking',
      duration: 2, // in hours, changed to number for easier calculation
      vehicle: 'GJ-01-AB-1234',
      status: 'active',
      amount: 150
    },
    {
      id: 2,
      date: '2024-05-18',
      location: 'SG Highway Parking',
      duration: 4,
      vehicle: 'GJ-05-CD-5678',
      status: 'completed',
      amount: 300
    },
    {
      id: 3,
      date: '2024-05-15',
      location: 'Navrangpura Parking',
      duration: 1,
      vehicle: 'GJ-01-XY-9012',
      status: 'cancelled',
      amount: 100
    }
  ];

  const [bookings, setBookings] = useState(initialBookings);
  const [extendingBookingId, setExtendingBookingId] = useState(null);
  const [additionalHours, setAdditionalHours] = useState(1);

  const handleExtendClick = (id) => {
    setExtendingBookingId(id);
    setAdditionalHours(1);
  };

  const handleConfirmExtension = (id) => {
    setBookings(prevBookings =>
      prevBookings.map(booking => {
        if (booking.id === id) {
          const newDuration = booking.duration + additionalHours;
          const newAmount = booking.amount + additionalHours * 75; // assuming ₹75 per hour
          return {
            ...booking,
            duration: newDuration,
            amount: newAmount
          };
        }
        return booking;
      })
    );
    setExtendingBookingId(null);
  };

  const handleCancelExtension = () => {
    setExtendingBookingId(null);
  };

  const calculateNewAmount = (booking) => {
    return booking.amount + additionalHours * 75;
  };

  return (
    <div className="my-booking-page">
      <div className="booking-container">
        <h1>My Bookings</h1>
        <div className="booking-list">
          {bookings.map(booking => (
            <div key={booking.id} className={`booking-card ${booking.status}`}>
              <div className="booking-header">
                <h3>{booking.location}</h3>
                <span className={`status ${booking.status}`}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
              </div>
              <div className="booking-details">
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Duration:</strong> {booking.duration} {booking.duration > 1 ? 'hours' : 'hour'}</p>
                <p><strong>Vehicle:</strong> {booking.vehicle}</p>
                <p><strong>Amount:</strong> ₹{booking.amount}</p>
              </div>
              {booking.status === 'active' && (
                extendingBookingId === booking.id ? (
                  <div className="extend-form">
                    <label>
                      Additional Hours:
                      <input
                        type="number"
                        min="1"
                        max="12"
                        value={additionalHours}
                        onChange={(e) => setAdditionalHours(Number(e.target.value))}
                      />
                    </label>
                    <p>New Amount: ₹{calculateNewAmount(booking)}</p>
                    <button className="btn confirm-btn" onClick={() => handleConfirmExtension(booking.id)}>Confirm</button>
                    <button className="btn cancel-btn" onClick={handleCancelExtension}>Cancel</button>
                  </div>
                ) : (
                  <button className="btn primary-btn" onClick={() => handleExtendClick(booking.id)}>Extend Booking</button>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

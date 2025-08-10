import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useLocation } from 'react-router-dom';
import './BookingConfirmationPage.css';

const BookingConfirmationPage = () => {
  const location = useLocation();
  const booking = location.state?.booking;

  const handlePrint = () => {
    window.print();
  };

  if (!booking) {
    return (
      <div className="booking-confirmation-page">
        <h2>Booking Not Found</h2>
        <p>No booking information available</p>
      </div>
    );
  }

  return (
    <div className="booking-confirmation-page">
      <h2>Booking Confirmation</h2>
      <div className="confirmation-card">
        <p><strong>Name:</strong> {booking.userName}</p>
        <p><strong>Slot Number:</strong> {booking.slotNumber}</p>
        <p><strong>Parking Location:</strong> {booking.parkingLocation}</p>
        <div className="qr-code">
          <QRCodeSVG value={booking.bookingId} size={128} />
        </div>
        <button className="btn primary" onClick={handlePrint}>Download / Print Confirmation</button>
      </div>
    </div>
  );
};

export default BookingConfirmationPage;

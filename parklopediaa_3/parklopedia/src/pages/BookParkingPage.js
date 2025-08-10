import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BookParkingPage.css';

const locations = ['Law Garden Parking', 'Manek Chowk Parking', 'SG Highway Parking', 'Navrangpura Parking'];
const vehicles = ['Car', 'Bike', 'Truck'];

const availabilityStatus = {
  available: { color: 'green', icon: '✔️' },
  limited: { color: 'orange', icon: '⚠️' },
  full: { color: 'red', icon: '❌' },
};

const BookParkingPage = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState(locations[0]);
  const [vehicle, setVehicle] = useState(vehicles[0]);
  const [availability, setAvailability] = useState('available');
  const [plateNumber, setPlateNumber] = useState('');

  const slots = {
    'Law Garden Parking': 50,
    'Manek Chowk Parking': 0,
    'SG Highway Parking': 40,
    'Navrangpura Parking': 0,
  };

  React.useEffect(() => {
    const slotCount = slots[location];
    if (slotCount > 10) {
      setAvailability('available');
    } else if (slotCount >= 5) {
      setAvailability('limited');
    } else {
      setAvailability('full');
    }
  }, [location]);

  // Remove cardNumber state completely
  // const [cardNumber, setCardNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      userName: 'Praxi Patel',
      slotNumber: 'A12',
      parkingLocation: location,
      bookingId: Date.now().toString(),
      date,
      time,
      vehicle,
      plateNumber
    };
    // Remove payment options step
    navigate('/booking-confirmation', { state: { booking: newBooking } });
  };

  return (
    <div className="book-parking-page">
      <h2>Book Parking</h2>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Date:
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          Time:
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
        </label>
        <label>
          Location:
          <select value={location} onChange={(e) => setLocation(e.target.value)}>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </label>
        <label>
          Vehicle:
          <select value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
            {vehicles.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </label>
        <div className="availability">
          <span style={{ color: availabilityStatus[availability].color, fontWeight: 'bold' }}>
            {availabilityStatus[availability].icon} {availability.charAt(0).toUpperCase() + availability.slice(1)} Slots
          </span>
        </div>
        
        <label>
          Car Plate Number:
          <input
            type="text"
            value={plateNumber}
            onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
            required
            placeholder="E.g. GJ01AB1234"
            pattern="[A-Z0-9]{6,12}"
            title="Enter valid plate number (6-12 alphanumeric characters)"
          />
        </label>
        
        {/* Remove card number input completely */}
        
    

        <button type="submit" className="btn primary">Confirm Booking</button>
      </form>
    </div>
  );
};

export default BookParkingPage;

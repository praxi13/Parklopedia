// Update the React import at the top
import React, { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { parkTheme } from './theme/theme';
import './styles/global.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BookParkingPage from './pages/BookParkingPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import DashboardPage from './pages/DashboardPage';
import FASTagRechargePage from './pages/FASTagRechargePage';
import MyBookingPage from './pages/MyBookingPage';
import ParkingLocationPage from './pages/ParkingLocationPage';
import ParkingMapsPage from './pages/ParkingMapsPage';
import PaymentsPage from './pages/PaymentsPage';
import BookingFormPage from './pages/BookingFormPage';
import VehicleRegistrationPage from './pages/VehicleRegistrationPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Read from localStorage on initial load
    return localStorage.getItem("isLoggedIn") === "true";
  });

  useEffect(() => {
    // Update localStorage when state changes
    localStorage.setItem("isLoggedIn", isLoggedIn.toString());
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <ThemeProvider theme={parkTheme}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book-parking" element={<BookParkingPage />} />
          <Route path="/booking-confirmation" element={<BookingConfirmationPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/fastag-recharge" element={<FASTagRechargePage />} />
          <Route path="/my-booking" element={<MyBookingPage />} />
          <Route path="/parking-location" element={<ParkingLocationPage />} />
          <Route path="/parking-maps" element={<ParkingMapsPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/booking-form" element={<BookingFormPage />} />
          <Route path="/vehicle-registration" element={<VehicleRegistrationPage />} />
        </Routes>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
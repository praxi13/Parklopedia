import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaCar, FaMapMarkedAlt, FaMoneyCheckAlt, FaCalendarCheck, FaTicketAlt, FaBolt } from 'react-icons/fa';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="homepage">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Parklopedia</h1>
          <p className="hero-subtitle">Your one-stop solution for parking management and FASTag recharge.</p>
          <div className="hero-buttons">
            <NavLink to="/book-parking" className="btn primary">
              <FaTicketAlt className="btn-icon" />
              Book Parking
            </NavLink>
            <NavLink to="/fastag-recharge" className="btn secondary">
              <FaBolt className="btn-icon" />
              Recharge FASTag
            </NavLink>
          </div>
        </div>
      </section>
      <section className="features-section">
        <h2>Features</h2>
        <div className="features-container">
          <div className="feature-card">
            <FaCalendarCheck className="feature-icon" />
            <h3>Easy Booking</h3>
            <p>Book parking spots quickly and easily with our intuitive interface.</p>
          </div>
          <div className="feature-card">
            <FaCar className="feature-icon" />
            <h3>Vehicle Management</h3>
            <p>Register and manage your vehicles seamlessly.</p>
          </div>
          <div className="feature-card">
            <FaMapMarkedAlt className="feature-icon" />
            <h3>Real-time Availability</h3>
            <p>Check real-time parking availability near you.</p>
          </div>
          <div className="feature-card">
            <FaMoneyCheckAlt className="feature-icon" />
            <h3>Secure Payments</h3>
            <p>Track and manage your payments securely and efficiently.</p>
          </div>
        </div>
      </section>
      <section className="testimonial-section">
        <h2>What Our Users Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>"Parklopedia has transformed the way I manage my parking. Highly recommended!"</p>
            <span>- Jane D.</span>
          </div>
          <div className="testimonial-card">
            <p>"The real-time availability feature saves me so much time."</p>
            <span>- Mark S.</span>
          </div>
        </div>
      </section>
    </div>
  );
}

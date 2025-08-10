import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li><NavLink to="/" activeClassName="active">Home</NavLink></li>
        <li><NavLink to="/dashboard" activeClassName="active">Dashboard</NavLink></li>
        <li><NavLink to="/my-booking" activeClassName="active">My Bookings</NavLink></li>
        <li><NavLink to="/book-parking" activeClassName="active">Book Parking</NavLink></li>
        <li><NavLink to="/fastag-recharge" activeClassName="active">FASTag Recharge</NavLink></li>
        <li><NavLink to="/vehicle-registration" activeClassName="active">Vehicle Registration</NavLink></li>
        <li><NavLink to="/payments" activeClassName="active">Payments</NavLink></li>
        <li><NavLink to="/parking-maps" activeClassName="active">Parking Maps</NavLink></li>
      </ul>
    </nav>
  );
}

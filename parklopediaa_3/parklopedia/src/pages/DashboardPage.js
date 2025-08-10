import React from 'react';
import './DashboardPageClean.css';

const DashboardPage = () => {
  const features = [
    {
      title: 'Booking Management',
      description: 'Easily manage your parking bookings with our intuitive interface.',
      link: '/my-booking',
    },
    {
      title: 'Vehicle Registration',
      description: 'Register and manage your vehicles seamlessly.',
      link: '/vehicle-registration',
    },
    {
      title: 'Payment Tracking',
      description: 'Keep track of your payment history and statuses.',
      link: '/payments',
    },
    {
      title: 'Real-time Parking Availability',
      description: 'View real-time availability of parking spots near you.',
      link: '/parking-maps',
    },
  ];

  const pastData = {
    bookings: [
      { id: 1, date: '2024-05-01', location: 'Lot A', status: 'Completed' },
      { id: 2, date: '2024-05-10', location: 'Lot B', status: 'Cancelled' },
    ],
    payments: [
      { id: 1, date: '2024-05-01', amount: '$10', status: 'Completed' },
      { id: 2, date: '2024-05-10', amount: '$15', status: 'Refunded' },
    ],
  };

  return (
    <div className="dashboard-page">
      <h2>Dashboard</h2>
      <p>Welcome to your dashboard! Here you can view your recent activity, bookings, and more.</p>
      <div className="features-container">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <h3><a href={feature.link}>{feature.title}</a></h3>
            <p>{feature.description}</p>
            <a href={feature.link} className="feature-button">Go to Feature</a>
          </div>
        ))}
      </div>
      <div className="past-data-container">
        <h3>Past Bookings</h3>
        <ul>
          {pastData.bookings.map((booking) => (
            <li key={booking.id}>
              {booking.date} - {booking.location} - {booking.status}
            </li>
          ))}
        </ul>
        <h3>Past Payments</h3>
        <ul>
          {pastData.payments.map((payment) => (
            <li key={payment.id}>
              {payment.date} - {payment.amount} - {payment.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DashboardPage;

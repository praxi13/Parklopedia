import React from 'react';
import './PaymentsPage.css';

export default function PaymentsPage() {
  const paymentHistory = [
    {
      id: 1,
      date: '2024-05-15',
      amount: '₹150',
      method: 'Credit Card',
      status: 'completed',
      parkingLocation: 'Law Garden Parking'
    },
    {
      id: 2,
      date: '2024-05-10',
      amount: '₹200',
      method: 'UPI',
      status: 'completed',
      parkingLocation: 'SG Highway Parking'
    },
    {
      id: 3,
      date: '2024-05-05',
      amount: '₹100',
      method: 'Debit Card',
      status: 'pending',
      parkingLocation: 'Navrangpura Parking'
    }
  ];

  return (
    <div className="payments-page">
      <div className="payments-container">
        <div className="payments-header">
          <h1>Payment History</h1>
        </div>
        <div className="payments-main">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.date}</td>
                  <td>{payment.amount}</td>
                  <td>{payment.method}</td>
                  <td>{payment.parkingLocation}</td>
                  <td>
                    <span className={`status ${payment.status}`}>
                      {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
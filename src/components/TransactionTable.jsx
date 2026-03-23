import React from "react";

export default function TransactionTable({ customer }) {
  return (
    <div className="card">
      <h3>{customer.customerName} Transaction Details</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Month</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {customer.transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.date}</td>
                <td>${transaction.amount}</td>
                <td>{transaction.month}</td>
                <td>{transaction.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

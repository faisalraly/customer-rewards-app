import React from "react";

export default function RewardsSummaryTable({ customers, monthHeaders }) {
  return (
    <div className="card">
      <h2>Monthly Reward Summary</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              {monthHeaders.map((month) => (
                <th key={month}>{month}</th>
              ))}
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.customerId}>
                <td>{customer.customerName}</td>
                {monthHeaders.map((month) => (
                  <td key={month}>{customer.monthly[month] || 0}</td>
                ))}
                <td><strong>{customer.totalPoints}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

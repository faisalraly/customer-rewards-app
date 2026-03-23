import React from "react";

export default function CustomerFilter({ customers, selectedCustomer, onChange }) {
  return (
    <div className="filter-box">
      <label htmlFor="customerFilter">Filter customer</label>
      <select
        id="customerFilter"
        value={selectedCustomer}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="all">All customers</option>
        {customers.map((customer) => (
          <option key={customer.customerId} value={customer.customerId}>
            {customer.customerName}
          </option>
        ))}
      </select>
    </div>
  );
}

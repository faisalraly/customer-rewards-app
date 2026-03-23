import React, { useEffect, useMemo, useState } from "react";
import CustomerFilter from "./components/CustomerFilter";
import RewardsSummaryTable from "./components/RewardsSummaryTable";
import StatCard from "./components/StatCard";
import TransactionTable from "./components/TransactionTable";
import { fetchTransactions } from "./services/rewardsApi";
import { buildRewardsReport, getMonthLabel } from "./utils/rewards";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState("all");

  useEffect(() => {
    let active = true;

    async function loadData() {
      setLoading(true);
      const data = await fetchTransactions();

      if (active) {
        setTransactions(data);
        setLoading(false);
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, []);

  const rewardsReport = useMemo(() => {
    return buildRewardsReport(transactions);
  }, [transactions]);

  const monthHeaders = useMemo(() => {
    const months = new Set(transactions.map((transaction) => getMonthLabel(transaction.date)));
    return Array.from(months);
  }, [transactions]);

  const displayedCustomers = useMemo(() => {
    if (selectedCustomer === "all") return rewardsReport;
    return rewardsReport.filter((customer) => customer.customerId === selectedCustomer);
  }, [rewardsReport, selectedCustomer]);

  const totalPointsAllCustomers = useMemo(() => {
    return rewardsReport.reduce((sum, customer) => sum + customer.totalPoints, 0);
  }, [rewardsReport]);

  return (
    <div className="app-shell">
      <div className="container">
        <header className="page-header">
          <div>
            <h1>Customer Rewards Dashboard</h1>
            <p>
              React JS solution that calculates monthly and total reward points
              for each customer over a three-month period.
            </p>
          </div>

          <CustomerFilter
            customers={rewardsReport}
            selectedCustomer={selectedCustomer}
            onChange={setSelectedCustomer}
          />
        </header>

        <section className="stats-grid">
          <StatCard
            title="Transactions"
            value={transactions.length}
            subtitle="Across the full 3-month period"
          />
          <StatCard
            title="Customers"
            value={rewardsReport.length}
            subtitle="Unique reward members"
          />
          <StatCard
            title="Total Reward Points"
            value={totalPointsAllCustomers}
            subtitle="All customers combined"
          />
        </section>

        {loading ? (
          <div className="card loading-box">Simulating API call...</div>
        ) : (
          <>
            <RewardsSummaryTable
              customers={displayedCustomers}
              monthHeaders={monthHeaders}
            />

            {displayedCustomers.map((customer) => (
              <TransactionTable key={customer.customerId} customer={customer} />
            ))}

            <div className="card rules-box">
              <h2>How points are calculated</h2>
              <ul>
                <li>No points for the first $50 of a transaction.</li>
                <li>1 point per dollar spent from $50 to $100.</li>
                <li>2 points per dollar spent above $100.</li>
                <li>$120 purchase = 50 + 40 = 90 points.</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

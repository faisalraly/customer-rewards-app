# Customer Rewards App

A React JS application that calculates reward points for customers based on purchase transactions over a three-month period.

## Reward Rules

- 2 points for every dollar spent over $100 in a transaction
- 1 point for every dollar spent between $50 and $100 in a transaction
- No points for the first $50

Example:
- A $120 purchase earns 90 points
- 50 points for the amount between $50 and $100
- 40 points for the amount over $100

## Features

- Monthly reward points per customer
- Total reward points per customer
- Transaction details
- Simulated asynchronous API call
- Built with React JS only
- No Redux
- Mock dataset included

## Run locally

```bash
npm install
npm run dev
```

## Notes

This project demonstrates:
- component-based structure
- separation of concerns
- reusable utility functions
- asynchronous data fetching simulation

export function calculatePoints(amount) {
  if (amount <= 50) return 0;

  const pointsBetween50And100 = Math.min(amount, 100) - 50;
  const pointsOver100 = amount > 100 ? (amount - 100) * 2 : 0;

  return pointsBetween50And100 + pointsOver100;
}

export function getMonthLabel(dateString) {
  return new Date(dateString).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function buildRewardsReport(transactions) {
  const report = {};

  transactions.forEach((transaction) => {
    const { customerId, customerName, amount, date } = transaction;
    const month = getMonthLabel(date);
    const points = calculatePoints(amount);

    if (!report[customerId]) {
      report[customerId] = {
        customerId,
        customerName,
        monthly: {},
        totalPoints: 0,
        transactions: [],
      };
    }

    if (!report[customerId].monthly[month]) {
      report[customerId].monthly[month] = 0;
    }

    report[customerId].monthly[month] += points;
    report[customerId].totalPoints += points;
    report[customerId].transactions.push({
      ...transaction,
      points,
      month,
    });
  });

  return Object.values(report);
}

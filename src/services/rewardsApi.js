import mockTransactions from "../data/transactions";

export function fetchTransactions() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTransactions);
    }, 900);
  });
}

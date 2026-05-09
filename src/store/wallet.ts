type Transaction = {
  id: number;
  type: "DEPOSIT";
  amount: number;
  status: "SUCCESS";
  date: string;
};

let balance = 250000;
let transactions: Transaction[] = [];

export const walletStore = {
  getBalance: () => balance,

  getTransactions: () => transactions,

  deposit: (amount: number) => {
    balance += amount;

    transactions.unshift({
      id: Date.now(),
      type: "DEPOSIT",
      amount,
      status: "SUCCESS",
      date: new Date().toLocaleString(),
    });
  },
};
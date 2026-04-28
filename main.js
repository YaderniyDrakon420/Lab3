const transactions = [
  {
    transaction_id: 1,
    transaction_date: "2026-04-01",
    transaction_amount: 150.75,
    transaction_type: "income",
    transaction_description: "Зарплата",
    merchant_name: "Company LLC",
    card_type: "debit"
  },
  {
    transaction_id: 2,
    transaction_date: "2026-04-02",
    transaction_amount: 45.20,
    transaction_type: "expense",
    transaction_description: "Покупка продуктов",
    merchant_name: "Supermarket",
    card_type: "debit"
  },
  {
    transaction_id: 3,
    transaction_date: "2026-04-03",
    transaction_amount: 120.00,
    transaction_type: "expense",
    transaction_description: "Одежда",
    merchant_name: "Clothing Store",
    card_type: "credit"
  },
  {
    transaction_id: 4,
    transaction_date: "2026-04-04",
    transaction_amount: 200.00,
    transaction_type: "income",
    transaction_description: "Фриланс",
    merchant_name: "Client",
    card_type: "credit"
  }
];

// //1
function getUniqueTransactionTypes(transactions) {
  const types = transactions.map(t => t.transaction_type);
  return [...new Set(types)];
}

const uniqueTypes = getUniqueTransactionTypes(transactions);
console.log(uniqueTypes);

// //2
// function calculateTotalAmount(transactions) {
//   return transactions.reduce((sum, t) => sum + t.transaction_amount, 0);
// }

// const total = calculateTotalAmount(transactions);
// console.log(total);

//3
// function getTransactionByType(transactions, type) {
//   return transactions.filter(t => t.card_type === type);
// }

// const debitTransactions = getTransactionByType(transactions, "debit");
// console.log(debitTransactions);

// //4
// function getTransactionsInDateRange(transactions, startDate, endDate) {
//   const start = new Date(startDate);
//   const end = new Date(endDate);

//   return transactions.filter(t => {
//     const date = new Date(t.transaction_date);
//     return date >= start && date <= end;
//   });
// }

// const result = getTransactionsInDateRange(
//   transactions,
//   "2026-04-01",
//   "2026-04-03"
// );

// console.log(result);

// //5
// function getTransactionsByMerchant(transactions, merchantName) {
//   return transactions.filter(t => t.merchant_name === merchantName);
// }

// const result = getTransactionsByMerchant(transactions, "Supermarket");
// console.log(result);

// //6
// function calculateAverageTransactionAmount(transactions) {
//   if (transactions.length === 0) return 0;

//   const total = transactions.reduce((sum, t) => sum + t.transaction_amount, 0);
//   return total / transactions.length;
// }

// const avg = calculateAverageTransactionAmount(transactions);
// console.log(avg);

//7
// function getTransactionsByAmountRange(transactions, minAmount, maxAmount) {
//   return transactions.filter(t => 
//     t.transaction_amount >= minAmount && t.transaction_amount <= maxAmount
//   );
// }

// const result = getTransactionsByAmountRange(transactions, 50, 150);
// console.log(result);

// //8
// function calculateTotalDebitAmount(transactions) {
//   return transactions
//     .filter(t => t.card_type === "debit")
//     .reduce((sum, t) => sum + t.transaction_amount, 0);
// }

// const totalDebit = calculateTotalDebitAmount(transactions);
// console.log(totalDebit);

// //9 
// function findMostTransactionsMonth(transactions) {
//   const monthCount = {};

//   transactions.forEach(t => {
//     const date = new Date(t.transaction_date);
//     const month = date.getMonth() + 1;

//     monthCount[month] = (monthCount[month] || 0) + 1;
//   });

//   let maxMonth = null;
//   let maxCount = 0;

//   for (let month in monthCount) {
//     if (monthCount[month] > maxCount) {
//       maxCount = monthCount[month];
//       maxMonth = month;
//     }
//   }

//   return maxMonth;
// }

// const month = findMostTransactionsMonth(transactions);
// console.log(month);

//10
// function findMostDebitTransactionMonth(transactions) {
//   const monthCount = {};

//   transactions
//     .filter(t => t.card_type === "debit")
//     .forEach(t => {
//       const date = new Date(t.transaction_date);
//       const month = date.getMonth() + 1;

//       monthCount[month] = (monthCount[month] || 0) + 1;
//     });

//   let maxMonth = null;
//   let maxCount = 0;

//   for (let month in monthCount) {
//     if (monthCount[month] > maxCount) {
//       maxCount = monthCount[month];
//       maxMonth = month;
//     }
//   }

//   return maxMonth;
// }

// const month = findMostDebitTransactionMonth(transactions);
// console.log(month);

// //11
// function mostTransactionTypes(transactions) {
//   let debitCount = 0;
//   let creditCount = 0;

//   transactions.forEach(t => {
//     if (t.card_type === "debit") debitCount++;
//     if (t.card_type === "credit") creditCount++;
//   });

//   if (debitCount > creditCount) return "debit";
//   if (creditCount > debitCount) return "credit";
//   return "equal";
// }

// const result = mostTransactionTypes(transactions);
// console.log(result);

//12
// function getTransactionsBeforeDate(transactions, date) {
//   const targetDate = new Date(date);

//   return transactions.filter(t => 
//     new Date(t.transaction_date) < targetDate
//   );
// }

// const result = getTransactionsBeforeDate(transactions, "2026-04-03");
// console.log(result);

//13
// function findTransactionById(transactions, id) {
//   return transactions.find(t => t.transaction_id === id);
// }

// const result = findTransactionById(transactions, 3);
// console.log(result);

// //14
// function mapTransactionDescriptions(transactions) {
//   return transactions.map(t => t.transaction_description);
// }

// const descriptions = mapTransactionDescriptions(transactions);
// console.log(descriptions);
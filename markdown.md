# 📘 Лабораторная работа №3  
## Основы работы с массивами, функциями и объектами в JavaScript

---

## 🎯 Цель работы
Изучить основы работы с массивами и функциями в JavaScript и применить их для обработки и анализа транзакций.

---

## 📦 Шаг 1. Массив транзакций

```javascript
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
```

---

# ⚙️ Шаг 2. Функции анализа транзакций

## 1. Уникальные типы транзакций
```javascript
function getUniqueTransactionTypes(transactions) {
  const types = transactions.map(t => t.transaction_type);
  return [...new Set(types)];
}
```

## 2. Общая сумма транзакций
```javascript
function calculateTotalAmount(transactions) {
  return transactions.reduce((sum, t) => sum + t.transaction_amount, 0);
}
```

## 3. По типу карты
```javascript
function getTransactionByType(transactions, type) {
  return transactions.filter(t => t.card_type === type);
}
```

## 4. Диапазон дат
```javascript
function getTransactionsInDateRange(transactions, startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  return transactions.filter(t => {
    const date = new Date(t.transaction_date);
    return date >= start && date <= end;
  });
}
```

## 5. По магазину
```javascript
function getTransactionsByMerchant(transactions, merchantName) {
  return transactions.filter(t => t.merchant_name === merchantName);
}
```

## 6. Среднее значение
```javascript
function calculateAverageTransactionAmount(transactions) {
  if (transactions.length === 0) return 0;

  const total = transactions.reduce((sum, t) => sum + t.transaction_amount, 0);
  return total / transactions.length;
}
```

## 7. Диапазон суммы
```javascript
function getTransactionsByAmountRange(transactions, minAmount, maxAmount) {
  return transactions.filter(t =>
    t.transaction_amount >= minAmount &&
    t.transaction_amount <= maxAmount
  );
}
```

## 8. Дебетовые транзакции
```javascript
function calculateTotalDebitAmount(transactions) {
  return transactions
    .filter(t => t.card_type === "debit")
    .reduce((sum, t) => sum + t.transaction_amount, 0);
}
```

## 9. Самый активный месяц
```javascript
function findMostTransactionsMonth(transactions) {
  const monthCount = {};

  transactions.forEach(t => {
    const month = new Date(t.transaction_date).getMonth() + 1;
    monthCount[month] = (monthCount[month] || 0) + 1;
  });

  let maxMonth = null;
  let maxCount = 0;

  for (let month in monthCount) {
    if (monthCount[month] > maxCount) {
      maxCount = monthCount[month];
      maxMonth = month;
    }
  }

  return maxMonth;
}
```

## 10. Самый активный месяц (debit)
```javascript
function findMostDebitTransactionMonth(transactions) {
  const monthCount = {};

  transactions
    .filter(t => t.card_type === "debit")
    .forEach(t => {
      const month = new Date(t.transaction_date).getMonth() + 1;
      monthCount[month] = (monthCount[month] || 0) + 1;
    });

  let maxMonth = null;
  let maxCount = 0;

  for (let month in monthCount) {
    if (monthCount[month] > maxCount) {
      maxCount = monthCount[month];
      maxMonth = month;
    }
  }

  return maxMonth;
}
```

## 11. Сравнение типов
```javascript
function mostTransactionTypes(transactions) {
  let debit = 0;
  let credit = 0;

  transactions.forEach(t => {
    if (t.card_type === "debit") debit++;
    if (t.card_type === "credit") credit++;
  });

  if (debit > credit) return "debit";
  if (credit > debit) return "credit";
  return "equal";
}
```

## 12. До даты
```javascript
function getTransactionsBeforeDate(transactions, date) {
  const target = new Date(date);

  return transactions.filter(t =>
    new Date(t.transaction_date) < target
  );
}
```

## 13. По ID
```javascript
function findTransactionById(transactions, id) {
  return transactions.find(t => t.transaction_id === id);
}
```

## 14. Описания
```javascript
function mapTransactionDescriptions(transactions) {
  return transactions.map(t => t.transaction_description);
}
```

---

# 🧪 Контрольные вопросы

## 1. Методы массивов
map, filter, reduce, find, forEach, some, every

## 2. Сравнение дат
Используем `new Date()` или ISO строки `YYYY-MM-DD`

## 3. Разница методов
- map → преобразование массива  
- filter → отбор элементов  
- reduce → одно итоговое значение  

---
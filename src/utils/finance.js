export const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const monthKey = (dateValue) => {
  const d = new Date(dateValue);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

export const monthLabel = (key) => {
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
};

export const getLastSixMonthKeys = () => {
  const now = new Date();
  return Array.from({ length: 6 }).map((_, index) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    return monthKey(d);
  });
};

export const buildMonthlyData = (transactions) => {
  const keys = getLastSixMonthKeys();

  return keys.map((key) => {
    const monthTransactions = transactions.filter((tx) => monthKey(tx.date) === key);
    const income = monthTransactions
      .filter((tx) => tx.type === "income")
      .reduce((sum, tx) => sum + Number(tx.amount), 0);
    const expense = monthTransactions
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + Number(tx.amount), 0);

    return {
      key,
      month: monthLabel(key),
      income,
      expense,
      net: income - expense,
    };
  });
};

export const applyFilters = (transactions, filters) => {
  const { search, category, type, dateFrom, dateTo, sortBy } = filters;

  const filtered = transactions.filter((tx) => {
    const text = search.trim().toLowerCase();
    const descriptionMatch = !text || tx.description.toLowerCase().includes(text);
    const categoryMatch = category === "all" || tx.category === category;
    const typeMatch = type === "all" || tx.type === type;
    const dateMatchFrom = !dateFrom || tx.date >= dateFrom;
    const dateMatchTo = !dateTo || tx.date <= dateTo;

    return descriptionMatch && categoryMatch && typeMatch && dateMatchFrom && dateMatchTo;
  });

  return filtered.sort((a, b) => {
    if (sortBy === "amount-asc") return Number(a.amount) - Number(b.amount);
    if (sortBy === "amount-desc") return Number(b.amount) - Number(a.amount);
    if (sortBy === "date-asc") return new Date(a.date) - new Date(b.date);
    return new Date(b.date) - new Date(a.date);
  });
};

export const toCsv = (transactions) => {
  const header = ["Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((tx) => [tx.date, tx.description, tx.category, tx.type, tx.amount]);
  const data = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  return data;
};

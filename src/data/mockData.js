const categories = [
  "Food",
  "Rent",
  "Salary",
  "Transport",
  "Entertainment",
  "Shopping",
  "Healthcare",
  "Freelance",
];

const descriptions = {
  Food: ["Grocery run", "Cafe lunch", "Dinner delivery"],
  Rent: ["Monthly apartment rent", "Utilities and rent", "Rental payment"],
  Salary: ["Primary salary", "Payroll credit", "Monthly salary"],
  Transport: ["Metro pass", "Fuel refill", "Cab rides"],
  Entertainment: ["Streaming subscription", "Movie night", "Concert tickets"],
  Shopping: ["Clothing order", "Household items", "Online purchase"],
  Healthcare: ["Pharmacy", "Clinic consultation", "Health insurance"],
  Freelance: ["Client milestone", "Freelance payout", "Project invoice"],
};

const seeded = [
  [0, 3, 4200, "Salary", "income"],
  [0, 8, 680, "Food", "expense"],
  [0, 10, 1500, "Rent", "expense"],
  [0, 13, 210, "Transport", "expense"],
  [0, 16, 340, "Shopping", "expense"],
  [1, 2, 4100, "Salary", "income"],
  [1, 6, 590, "Food", "expense"],
  [1, 9, 900, "Freelance", "income"],
  [1, 15, 1450, "Rent", "expense"],
  [1, 21, 180, "Entertainment", "expense"],
  [2, 4, 4100, "Salary", "income"],
  [2, 7, 640, "Food", "expense"],
  [2, 11, 220, "Healthcare", "expense"],
  [2, 17, 1500, "Rent", "expense"],
  [2, 23, 260, "Transport", "expense"],
  [3, 3, 4100, "Salary", "income"],
  [3, 8, 560, "Food", "expense"],
  [3, 12, 1200, "Freelance", "income"],
  [3, 18, 1490, "Rent", "expense"],
  [3, 20, 240, "Entertainment", "expense"],
  [4, 1, 4000, "Salary", "income"],
  [4, 6, 520, "Shopping", "expense"],
  [4, 14, 1480, "Rent", "expense"],
  [5, 5, 4000, "Salary", "income"],
  [5, 19, 610, "Food", "expense"],
];

const clampDay = (year, month, day) => {
  const last = new Date(year, month + 1, 0).getDate();
  return Math.min(day, last);
};

const toDate = (monthOffset, day) => {
  const now = new Date();
  const base = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1);
  const clamped = clampDay(base.getFullYear(), base.getMonth(), day);
  const date = new Date(base.getFullYear(), base.getMonth(), clamped);
  return date.toISOString().slice(0, 10);
};

export const mockTransactions = seeded.map((item, index) => {
  const [monthOffset, day, amount, category, type] = item;
  const descPool = descriptions[category] || ["Transaction"];

  return {
    id: `tx-${String(index + 1).padStart(3, "0")}`,
    date: toDate(monthOffset, day),
    amount,
    category,
    type,
    description: descPool[index % descPool.length],
  };
});

export { categories };

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Card from "../ui/Card";
import { buildMonthlyData, currency } from "../../utils/finance";

export default function InsightsPanel({ transactions }) {
  const monthly = buildMonthlyData(transactions);

  const byCategory = transactions
    .filter((tx) => tx.type === "expense")
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + Number(tx.amount);
      return acc;
    }, {});

  const highestSpendingCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  const bestExpenseMonth = [...monthly].sort((a, b) => b.expense - a.expense)[0];
  const bestIncomeMonth = [...monthly].sort((a, b) => b.income - a.income)[0];

  const totalIncome = monthly.reduce((sum, m) => sum + m.income, 0);
  const totalExpense = monthly.reduce((sum, m) => sum + m.expense, 0);
  const ratio = totalIncome === 0 ? 0 : (totalExpense / totalIncome) * 100;

  const currentMonthFood = transactions
    .filter((tx) => tx.type === "expense" && tx.category === "Food" && tx.date.startsWith(new Date().toISOString().slice(0, 7)))
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const prevMonthDate = new Date();
  prevMonthDate.setMonth(prevMonthDate.getMonth() - 1);
  const prevMonthPrefix = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, "0")}`;

  const previousMonthFood = transactions
    .filter((tx) => tx.type === "expense" && tx.category === "Food" && tx.date.startsWith(prevMonthPrefix))
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const deltaFoodPercent = previousMonthFood
    ? ((currentMonthFood - previousMonthFood) / previousMonthFood) * 100
    : 0;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm text-slate-500 dark:text-slate-400">Highest spending category</p>
          <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
            {highestSpendingCategory ? highestSpendingCategory[0] : "-"}
          </p>
          <p className="mt-1 text-sm text-rose-600 dark:text-rose-300">
            {highestSpendingCategory ? currency.format(highestSpendingCategory[1]) : "No expense data"}
          </p>
        </Card>

        <Card>
          <p className="text-sm text-slate-500 dark:text-slate-400">Month with highest expenses</p>
          <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">{bestExpenseMonth?.month || "-"}</p>
          <p className="mt-1 text-sm text-rose-600 dark:text-rose-300">{currency.format(bestExpenseMonth?.expense || 0)}</p>
        </Card>

        <Card>
          <p className="text-sm text-slate-500 dark:text-slate-400">Month with highest income</p>
          <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">{bestIncomeMonth?.month || "-"}</p>
          <p className="mt-1 text-sm text-emerald-600 dark:text-emerald-300">{currency.format(bestIncomeMonth?.income || 0)}</p>
        </Card>

        <Card>
          <p className="text-sm text-slate-500 dark:text-slate-400">Expense vs Income Ratio</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div className="h-full rounded-full bg-gradient-to-r from-rose-500 to-orange-500" style={{ width: `${Math.min(ratio, 100)}%` }} />
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{ratio.toFixed(1)}% of income spent</p>
        </Card>
      </section>

      <Card>
        <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Monthly Comparison (Income vs Expense)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip formatter={(value) => currency.format(Number(value))} />
              <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="expense" fill="#f43f5e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Fun Observation</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          You spent {Math.abs(deltaFoodPercent).toFixed(1)}% {deltaFoodPercent >= 0 ? "more" : "less"} on Food this month compared to last month.
        </p>
      </Card>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceTrendChart from "../components/dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "../components/dashboard/SpendingBreakdownChart";
import useFinanceStore from "../store/useFinanceStore";
import { buildMonthlyData } from "../utils/finance";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Dashboard() {
  const transactions = useFinanceStore((state) => state.transactions);
  const role = useFinanceStore((state) => state.role);
  const isAdmin = role === "admin";
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter((tx) => tx.type === "income")
      .reduce((sum, tx) => sum + Number(tx.amount), 0);

    const totalExpenses = transactions
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + Number(tx.amount), 0);

    return {
      totalIncome,
      totalExpenses,
      totalBalance: totalIncome - totalExpenses,
    };
  }, [transactions]);

  const monthly = useMemo(() => buildMonthlyData(transactions), [transactions]);

  const spendingByCategory = useMemo(() => {
    const grouped = transactions
      .filter((tx) => tx.type === "expense")
      .reduce((acc, tx) => {
        acc[tx.category] = (acc[tx.category] || 0) + Number(tx.amount);
        return acc;
      }, {});

    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-28 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          <div className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SummaryCards {...stats} />

      <Card className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">Quick Actions</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {isAdmin
              ? "You can manage transactions directly from the Transactions page."
              : "Viewer role can analyze data only. Switch to Admin to modify transaction records."}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" disabled={!isAdmin} title={!isAdmin ? "Only admin can add income entries" : "Add income"}>
            Add Income {!isAdmin ? "(Admin only)" : ""}
          </Button>
          <Button disabled={!isAdmin} title={!isAdmin ? "Only admin can add expense entries" : "Add expense"}>
            Add Expense {!isAdmin ? "(Admin only)" : ""}
          </Button>
        </div>
      </Card>

      <section className="grid gap-4 xl:grid-cols-2">
        <BalanceTrendChart data={monthly} />
        <SpendingBreakdownChart data={spendingByCategory} />
      </section>
    </div>
  );
}

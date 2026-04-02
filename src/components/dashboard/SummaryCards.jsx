import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";
import Card from "../ui/Card";
import { currency } from "../../utils/finance";

export default function SummaryCards({ totalBalance, totalIncome, totalExpenses }) {
  const items = [
    {
      label: "Total Balance",
      value: totalBalance,
      icon: Wallet,
      color: "from-cyan-500 to-sky-500",
    },
    {
      label: "Total Income",
      value: totalIncome,
      icon: ArrowUpCircle,
      color: "from-emerald-500 to-teal-500",
    },
    {
      label: "Total Expenses",
      value: totalExpenses,
      icon: ArrowDownCircle,
      color: "from-rose-500 to-orange-500",
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.label} className="relative overflow-hidden">
            <div className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.color}`} />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">{currency.format(item.value)}</p>
              </div>
              <div className={`rounded-xl bg-gradient-to-br p-3 text-white shadow ${item.color}`}>
                <Icon size={20} />
              </div>
            </div>
          </Card>
        );
      })}
    </section>
  );
}

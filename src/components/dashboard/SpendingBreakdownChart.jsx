import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import Card from "../ui/Card";
import { currency } from "../../utils/finance";

const COLORS = ["#0ea5e9", "#f43f5e", "#14b8a6", "#f97316", "#a855f7", "#84cc16", "#eab308", "#64748b"];

export default function SpendingBreakdownChart({ data }) {
  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Spending Breakdown</h3>
      <div className="h-72">
        {data.length === 0 ? (
          <div className="grid h-full place-items-center rounded-xl border border-dashed border-slate-300 text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No expense data yet.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={65} outerRadius={105} paddingAngle={3}>
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => currency.format(Number(value))} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}

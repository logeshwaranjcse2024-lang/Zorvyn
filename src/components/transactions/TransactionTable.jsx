import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { currency } from "../../utils/finance";

export default function TransactionTable({ transactions, isAdmin, onEdit, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="grid min-h-[260px] place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">No transactions found</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try changing your filters or add a new transaction.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500 dark:bg-slate-800/70 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-t border-slate-100 dark:border-slate-800">
                <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{tx.date}</td>
                <td className="px-4 py-3 text-slate-900 dark:text-slate-100">{tx.description}</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{tx.category}</td>
                <td className="px-4 py-3">
                  <Badge tone={tx.type}>{tx.type}</Badge>
                </td>
                <td className={`px-4 py-3 font-medium ${tx.type === "income" ? "text-emerald-600 dark:text-emerald-300" : "text-rose-600 dark:text-rose-300"}`}>
                  {tx.type === "income" ? "+" : "-"}
                  {currency.format(tx.amount)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      className="px-3 py-1"
                      onClick={() => onEdit(tx)}
                      disabled={!isAdmin}
                      title={!isAdmin ? "Only admin can edit transactions" : "Edit transaction"}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      className="px-3 py-1"
                      onClick={() => onDelete(tx.id)}
                      disabled={!isAdmin}
                      title={!isAdmin ? "Only admin can delete transactions" : "Delete transaction"}
                    >
                      Delete
                    </Button>
                  </div>
                  {!isAdmin && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Admin only</p>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

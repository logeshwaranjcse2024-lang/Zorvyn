import useFinanceStore from "../store/useFinanceStore";
import InsightsPanel from "../components/insights/InsightsPanel";
import Button from "../components/ui/Button";

export default function Insights() {
  const transactions = useFinanceStore((state) => state.transactions);
  const role = useFinanceStore((state) => state.role);
  const isAdmin = role === "admin";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Insights</h2>
        <Button
          variant="secondary"
          disabled={!isAdmin}
          title={!isAdmin ? "Only admin can trigger insight snapshots" : "Generate snapshot"}
        >
          Generate Snapshot {!isAdmin ? "(Admin only)" : ""}
        </Button>
      </div>

      {!isAdmin && (
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Viewer role can explore analytics only. Snapshot generation is available for Admin.
        </div>
      )}

      <InsightsPanel transactions={transactions} />
    </div>
  );
}

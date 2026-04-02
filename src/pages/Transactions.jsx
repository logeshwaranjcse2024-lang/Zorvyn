import { useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";
import useFinanceStore from "../store/useFinanceStore";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionTable from "../components/transactions/TransactionTable";
import AddEditTransactionModal from "../components/transactions/AddEditTransactionModal";
import Button from "../components/ui/Button";
import { applyFilters, toCsv } from "../utils/finance";

export default function Transactions() {
  const role = useFinanceStore((state) => state.role);
  const transactions = useFinanceStore((state) => state.transactions);
  const filters = useFinanceStore((state) => state.filters);
  const setFilter = useFinanceStore((state) => state.setFilter);
  const resetFilters = useFinanceStore((state) => state.resetFilters);
  const addTransaction = useFinanceStore((state) => state.addTransaction);
  const editTransaction = useFinanceStore((state) => state.editTransaction);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);

  const isAdmin = role === "admin";
  const [openModal, setOpenModal] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);

  const filteredTransactions = useMemo(
    () => applyFilters(transactions, filters),
    [transactions, filters],
  );

  const handleOpenAdd = () => {
    setSelectedTx(null);
    setOpenModal(true);
  };

  const handleOpenEdit = (transaction) => {
    setSelectedTx(transaction);
    setOpenModal(true);
  };

  const handleSubmit = (payload) => {
    if (selectedTx) {
      editTransaction(selectedTx.id, payload);
      return;
    }

    addTransaction(payload);
  };

  const handleExportCsv = () => {
    const csv = toCsv(filteredTransactions);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "transactions.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="space-y-4">
      {!isAdmin && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          You are in Viewer mode. Editing transactions is restricted. Switch to Admin role in the top bar to add, edit, or delete transactions.
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Transactions</h2>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleExportCsv}>
            <Download size={16} /> Export CSV
          </Button>
          <Button
            onClick={handleOpenAdd}
            disabled={!isAdmin}
            title={!isAdmin ? "Only admin can add transactions" : "Add transaction"}
          >
            <Plus size={16} /> Add Transaction {!isAdmin ? "(Admin only)" : ""}
          </Button>
        </div>
      </div>

      <TransactionFilters filters={filters} setFilter={setFilter} resetFilters={resetFilters} />

      <TransactionTable
        transactions={filteredTransactions}
        isAdmin={isAdmin}
        onEdit={handleOpenEdit}
        onDelete={deleteTransaction}
      />

      <AddEditTransactionModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmit}
        transaction={selectedTx}
      />
    </div>
  );
}

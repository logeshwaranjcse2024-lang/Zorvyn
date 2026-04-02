import { useEffect, useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { categories } from "../../data/mockData";

const getInitial = (transaction) => ({
  date: transaction?.date || new Date().toISOString().slice(0, 10),
  description: transaction?.description || "",
  category: transaction?.category || "Food",
  type: transaction?.type || "expense",
  amount: transaction?.amount || "",
});

export default function AddEditTransactionModal({
  isOpen,
  onClose,
  onSubmit,
  transaction,
}) {
  const [form, setForm] = useState(getInitial(transaction));

  useEffect(() => {
    setForm(getInitial(transaction));
  }, [transaction, isOpen]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={transaction ? "Edit Transaction" : "Add Transaction"}
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          required
          type="date"
          value={form.date}
          onChange={(event) => handleChange("date", event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
        <input
          required
          type="text"
          value={form.description}
          placeholder="Description"
          onChange={(event) => handleChange("description", event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
        <div className="grid grid-cols-2 gap-3">
          <select
            value={form.category}
            onChange={(event) => handleChange("category", event.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <select
            value={form.type}
            onChange={(event) => handleChange("type", event.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <input
          required
          min={1}
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(event) => handleChange("amount", event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  );
}

import { categories } from "../../data/mockData";
import Button from "../ui/Button";

export default function TransactionFilters({ filters, setFilter, resetFilters }) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2 xl:grid-cols-6">
      <input
        type="text"
        value={filters.search}
        onChange={(event) => setFilter("search", event.target.value)}
        placeholder="Search description"
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
      />

      <select
        value={filters.category}
        onChange={(event) => setFilter("category", event.target.value)}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
      >
        <option value="all">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={filters.type}
        onChange={(event) => setFilter("type", event.target.value)}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
      >
        <option value="all">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="date"
        value={filters.dateFrom}
        onChange={(event) => setFilter("dateFrom", event.target.value)}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
      />

      <input
        type="date"
        value={filters.dateTo}
        onChange={(event) => setFilter("dateTo", event.target.value)}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
      />

      <div className="flex gap-2">
        <select
          value={filters.sortBy}
          onChange={(event) => setFilter("sortBy", event.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="amount-desc">Amount (High to Low)</option>
          <option value="amount-asc">Amount (Low to High)</option>
        </select>
        <Button variant="secondary" className="whitespace-nowrap" onClick={resetFilters}>
          Reset
        </Button>
      </div>
    </div>
  );
}

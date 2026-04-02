import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { mockTransactions } from "../data/mockData";

const defaultFilters = {
  search: "",
  category: "all",
  type: "all",
  dateFrom: "",
  dateTo: "",
  sortBy: "date-desc",
};

const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: "viewer",
      filters: defaultFilters,
      setRole: (role) => set({ role }),
      addTransaction: (tx) =>
        set((state) => ({
          transactions: [
            {
              id: tx.id || `tx-${Date.now()}`,
              ...tx,
              amount: Number(tx.amount),
            },
            ...state.transactions,
          ],
        })),
      editTransaction: (id, updatedTx) =>
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.id === id
              ? {
                  ...tx,
                  ...updatedTx,
                  amount:
                    updatedTx.amount !== undefined
                      ? Number(updatedTx.amount)
                      : Number(tx.amount),
                }
              : tx,
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((tx) => tx.id !== id),
        })),
      setFilter: (key, value) =>
        set((state) => ({
          filters: {
            ...state.filters,
            [key]: value,
          },
        })),
      resetFilters: () =>
        set({
          filters: defaultFilters,
        }),
    }),
    {
      name: "finance-dashboard-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
      }),
    },
  ),
);

export const initialFilters = defaultFilters;
export default useFinanceStore;

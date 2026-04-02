# Finance Dashboard UI

A complete frontend finance dashboard built as a React + Vite internship assignment.

The app includes role-based controls (Viewer/Admin), transaction management, filtering, charts, insights, dark mode, CSV export, and responsive navigation.

## Tech Stack

- React (Vite)
- Tailwind CSS
- React Router v6
- Zustand (state management + persistence)
- Recharts (data visualization)
- Lucide React (icons)

## How To Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Features

- Fixed desktop sidebar and mobile navigation (drawer + bottom nav)
- Top navbar with:
  - role badge
  - role switcher (Viewer/Admin)
  - dark mode toggle
- Dashboard page:
  - summary cards (balance, income, expense)
  - 6-month balance trend line chart
  - spending breakdown donut chart
- Transactions page:
  - filter bar (search, category, type, date range, sorting)
  - reset filters button
  - table with badges and amounts
  - empty state when no results
  - admin-only add/edit/delete actions via modal
  - CSV export button
- Insights page:
  - highest spending category
  - month with highest expenses
  - month with highest income
  - expense vs income ratio
  - monthly comparison bar chart
  - fun observation comparing current vs previous month food spending
- Mock data with 25 transactions over the last 6 months
- localStorage persistence for:
  - transactions
  - role
  - dark mode preference
- subtle transitions for route changes and modal open
- loading skeletons on dashboard first render

## Role Switching

- Use the role dropdown in the top navbar.
- Viewer:
  - read-only mode
  - no add/edit/delete controls shown
- Admin:
  - full transaction CRUD controls

## Folder Structure

```text
src/
  components/
    layout/
      Layout.jsx
      Navbar.jsx
      Sidebar.jsx
    dashboard/
      SummaryCards.jsx
      BalanceTrendChart.jsx
      SpendingBreakdownChart.jsx
    transactions/
      TransactionFilters.jsx
      TransactionTable.jsx
      AddEditTransactionModal.jsx
    insights/
      InsightsPanel.jsx
    ui/
      Badge.jsx
      Button.jsx
      Card.jsx
      Modal.jsx
  data/
    mockData.js
  pages/
    Dashboard.jsx
    Transactions.jsx
    Insights.jsx
  store/
    useFinanceStore.js
  utils/
    finance.js
  App.jsx
  main.jsx
  index.css
```

## Notes

- No backend is required.
- All data is mocked and persisted client-side.

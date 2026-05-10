import { useState, useEffect } from "react";
import ExpenseForm from "./Components/ExpenseForm";
import ExpenseList from "./Components/ExpenseList";
import SummaryPanel from "./Components/SummaryPanel";
import CurrencyConverter from "./Components/CurrencyConverter";

const CATEGORIES = ["Food", "Travel", "Marketing", "Utilities", "Other"];

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const sum = expenses.reduce((acc, e) => acc + parseFloat(e.amount || 0), 0);
    setTotal(sum);
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [
      { ...expense, id: Date.now() },
      ...prev,
    ]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const categoryBreakdown = CATEGORIES.reduce((acc, cat) => {
    const catTotal = expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);
    if (catTotal > 0) acc[cat] = catTotal;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">

      <header className="bg-gray-900 border-b border-gray-800 px-4 py-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold
             tracking-tight text-lime-400">
              ExpenseTrackr
            </h1>
            <p className="text-gray-400 text-sm mt-0.5">
              Log, categorise & convert your expenses
            </p>
          </div>
          <span className="hidden sm:block text-xs text-gray-600 border
           border-gray-700 rounded-full px-3 py-1">
            Marketing Mojito Assignment
          </span>
        </div>
      </header>


      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 grid 
      grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-1 flex flex-col gap-6">
          <ExpenseForm onAdd={addExpense} categories={CATEGORIES} />
          <SummaryPanel total={total} breakdown={categoryBreakdown} />
          <CurrencyConverter totalUSD={total} />
        </div>


        <div className="lg:col-span-2">
          <ExpenseList expenses={expenses} onDelete={deleteExpense} />
        </div>
      </main>
    </div>
  );
}

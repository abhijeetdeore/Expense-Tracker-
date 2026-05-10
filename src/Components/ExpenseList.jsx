const CATEGORY_COLORS = {
    Food: "bg-orange-400/20 text-orange-300 border-orange-400/30",
    Travel: "bg-blue-400/20 text-blue-300 border-blue-400/30",
    Marketing: "bg-purple-400/20 text-purple-300 border-purple-400/30",
    Utilities: "bg-yellow-400/20 text-yellow-300 border-yellow-400/30",
    Other: "bg-gray-400/20 text-gray-300 border-gray-400/30",
};

export default function ExpenseList({ expenses, onDelete }) {
    if (expenses.length === 0) {
        return (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 flex flex-col 
      items-center justify-center text-center min-h-[300px]">
                <h3 className="text-gray-300 font-semibold text-lg mb-1">
                    No expenses yet
                </h3>
                <p className="text-gray-500 text-sm">
                    Add your first expense using the form to get started.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
                <span>All Expenses</span>
                <span className="text-xs font-medium text-gray-400 bg-gray-800 rounded-full
         px-3 py-1 border border-gray-700">
                    {expenses.length} {expenses.length === 1 ? "entry" : "entries"}
                </span>
            </h2>

            <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-1">
                {expenses.map((expense) => (
                    <div
                        key={expense.id}
                        className="flex items-center justify-between bg-gray-800 border
             border-gray-700 rounded-xl px-4 py-3.5 hover:border-gray-600
              transition-colors group"
                    >

                        <div className="flex items-center gap-3 min-w-0">
                            <div className="min-w-0">
                                <p className="text-white font-semibold text-sm truncate">
                                    {expense.name}
                                </p>
                                <span
                                    className={`inline-block text-xs font-medium border rounded-full 
                    px-2 py-0.5 mt-0.5 ${CATEGORY_COLORS[expense.category] || CATEGORY_COLORS["Other"]
                                        }`}
                                >
                                    {expense.category}
                                </span>
                            </div>
                        </div>


                        <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                            <span className="text-lime-400 font-bold text-base">
                                ${parseFloat(expense.amount).toFixed(2)}
                            </span>
                            <button
                                onClick={() => onDelete(expense.id)}
                                title="Delete expense"
                                className="w-8 h-8 rounded-lg bg-gray-700 hover:bg-red-500/20
                 hover:border-red-500/40 border border-transparent text-gray-500
                  hover:text-red-400 flex items-center justify-center transition-all text-sm"
                            >
                                X
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
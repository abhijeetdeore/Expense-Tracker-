import { useState } from "react";

export default function ExpenseForm({ onAdd, categories }) {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState(categories[0]);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return setError("Please enter an expense name.");
        if (!amount || isNaN(amount) || parseFloat(amount) <= 0)
            return setError("Please enter a valid amount.");

        onAdd({ name: name.trim(), amount: parseFloat(amount), category });
        setName("");
        setAmount("");
        setCategory(categories[0]);
        setError("");
    };

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h2 className="text-lg font-bold
       text-white mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-lime-400 text-black rounded-full
         flex items-center justify-center text-sm font-black">
                    +
                </span>
                Add Expense
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">

                <div>
                    <label className="block text-xs font-semibold
           text-gray-400 mb-1 uppercase tracking-wide">
                        Expense Name
                    </label>
                    <input
                        type="text"
                        placeholder="e.g. Team Lunch"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            setError("");
                        }}
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5
             text-white text-sm placeholder-gray-500 focus:outline-none
              focus:border-lime-400 transition-colors"
                    />
                </div>


                <div>
                    <label className="block text-xs font-semibold
           text-gray-400 mb-1 uppercase tracking-wide">
                        Amount (USD)
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">
                            $
                        </span>
                        <input
                            type="number"
                            placeholder="0.00"
                            value={amount}
                            min="0"
                            step="0.01"
                            onChange={(e) => {
                                setAmount(e.target.value);
                                setError("");
                            }}
                            className="w-full bg-gray-800 border
                             border-gray-700 rounded-xl pl-8 pr-4 py-2.5 text-white text-sm
                              placeholder-gray-500 focus:outline-none focus:border-lime-400 transition-colors"
                        />
                    </div>



                </div>


                <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wide">
                        Category
                    </label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-gray-800 border
                         border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none
                          focus:border-lime-400 transition-colors cursor-pointer"
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>


                {error && (
                    <p className="text-red-400 text-xs font-medium bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                        {error}
                    </p>
                )}


                <button
                    type="submit"
                    className="w-full bg-lime-400 hover:bg-lime-300 text-black font-bold rounded-xl py-2.5 text-sm transition-colors mt-1"
                >
                    Add Expense
                </button>
            </form>
        </div>
    );
}
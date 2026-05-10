const CATEGORY_COLORS = {
    Food: { bar: "bg-orange-400", text: "text-orange-300" },
    Travel: { bar: "bg-blue-400", text: "text-blue-300" },
    Marketing: { bar: "bg-purple-400", text: "text-purple-300" },
    Utilities: { bar: "bg-yellow-400", text: "text-yellow-300" },
    Other: { bar: "bg-gray-400", text: "text-gray-300" },
};

export default function SummaryPanel({ total, breakdown }) {
    const hasData = Object.keys(breakdown).length > 0;

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">

            <div className="mb-5">
                <p className="text-xs font-semibold text-gray-400
         uppercase tracking-wide mb-1">
                    Total Spent
                </p>
                <p className="text-4xl font-extrabold text-white
         tracking-tight">
                    ${total.toFixed(2)}
                    <span className="text-lg text-gray-500 font-normal ml-1">USD</span>
                </p>
            </div>


            <div className="border-t border-gray-800 mb-4" />


            <div>
                <p className="text-xs font-semibold text-gray-400 
        uppercase tracking-wide mb-3">
                    Spending by Category
                </p>

                {!hasData ? (
                    <p className="text-gray-600 text-sm italic">No data yet.</p>
                ) : (
                    <div className="flex flex-col gap-3">
                        {Object.entries(breakdown).map(([cat, amt]) => {
                            const pct = total > 0 ? (amt / total) * 100 : 0;
                            const colors = CATEGORY_COLORS[cat] || CATEGORY_COLORS["Other"];
                            return (
                                <div key={cat}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm text-gray-300">
                                            {cat}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs font-medium ${colors.text}`}>
                                                {pct.toFixed(0)}%
                                            </span>
                                            <span className="text-sm font-bold text-white">
                                                ${amt.toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${colors.bar} transition-all duration-500`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
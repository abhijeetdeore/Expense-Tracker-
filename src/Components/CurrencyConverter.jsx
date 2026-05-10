import { useState, useEffect } from "react";

const CURRENCIES = ["EUR", "GBP", "INR", "JPY", "AUD", "CAD", "SGD", "AED"];

const CURRENCY_FLAGS = {
    EUR: "🇪🇺",
    GBP: "🇬🇧",
    INR: "🇮🇳",
    JPY: "🇯🇵",
    AUD: "🇦🇺",
    CAD: "🇨🇦",
    SGD: "🇸🇬",
    AED: "🇦🇪",
};

export default function CurrencyConverter({ totalUSD }) {
    const [targetCurrency, setTargetCurrency] = useState("INR");
    const [rate, setRate] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [lastUpdated, setLastUpdated] = useState(null);

    useEffect(() => {
        const fetchRate = async () => {
            setLoading(true);
            setError("");
            try {
                const res = await fetch(
                    `https://api.frankfurter.dev/v1/latest?from=USD&to=${targetCurrency}`
                );
                if (!res.ok) throw new Error("API error");
                const data = await res.json();
                setRate(data.rates[targetCurrency]);
                setLastUpdated(new Date().toLocaleTimeString());
            } catch (err) {
                setError("Could not fetch exchange rate. Showing cached data if available.");

            } finally {
                setLoading(false);
            }
        };

        fetchRate();
    }, [targetCurrency]);

    const converted = rate ? (totalUSD * rate).toFixed(2) : null;

    return (
        <div className="bg-gray-900 border border-gray-800
     rounded-2xl p-5">
            <h2 className="text-lg font-bold text-white mb-4 
            flex items-center gap-2">
                <span>🔄
                </span> Currency Converter
            </h2>


            <div className="mb-4">
                <label className="block text-xs font-semibold
         text-gray-400 mb-1 uppercase tracking-wide">
                    Convert Total To
                </label>
                <select
                    value={targetCurrency}
                    onChange={(e) => setTargetCurrency(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 
          rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none
           focus:border-lime-400 transition-colors cursor-pointer"
                >
                    {CURRENCIES.map((c) => (
                        <option key={c} value={c}>
                            {CURRENCY_FLAGS[c]} {c}
                        </option>
                    ))}
                </select>
            </div>


            <div className="bg-gray-800 border border-gray-700 
            rounded-xl p-4">

                <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm flex items-center gap-1.5">
                        🇺🇸 USD
                    </span>
                    <span className="text-white
                     font-bold">${totalUSD.toFixed(2)}
                    </span>
                </div>

                <div className="border-t border-gray-700 my-2" />


                <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm flex 
                    items-center gap-1.5">
                        {CURRENCY_FLAGS[targetCurrency]} {targetCurrency}
                    </span>

                    {loading ? (
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-lime-400 border-t-transparent 
                            rounded-full animate-spin" />
                            <span className="text-gray-500 text-sm">Fetching...</span>
                        </div>
                    ) : converted !== null ? (
                        <span className="text-lime-400 font-extrabold text-lg">
                            {parseFloat(converted).toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            })}
                        </span>
                    ) : (
                        <span className="text-gray-500 text-sm">—</span>
                    )}
                </div>


                {rate && !loading && (
                    <p className="text-gray-600 text-xs mt-3">
                        1 USD = {rate} {targetCurrency}
                        {lastUpdated && ` · Updated at ${lastUpdated}`}
                    </p>
                )}
            </div>


            {error && (
                <div className="mt-3 bg-red-900/20 border border-red-500/20 
                rounded-lg px-3 py-2">
                    <p className="text-red-400 text-xs">
                        ⚠️ {error}</p>
                </div>
            )}

            <p className="text-gray-600 text-xs mt-3
             text-center">
                Rates via{" "}
                <a
                    href="https://www.frankfurter.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500
                     hover:text-lime-400 transition-colors underline"
                >
                    Frankfurter API



                </a>



            </p>

        </div>
    );
}

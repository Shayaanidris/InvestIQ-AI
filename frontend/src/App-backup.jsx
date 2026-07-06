import { useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY;

function App() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${search.toUpperCase()}&apikey=${API_KEY}`
      );

      const data = await response.json();

      console.log(data);

      const series = data["Time Series (Daily)"];

      if (!quote || !quote["05. price"]) {
        setResult({
          error: "Stock or crypto not found.",
        });
        setLoading(false);
        return;
      }

      setResult({
  symbol: quote["01. symbol"],
  price: Number(quote["05. price"]).toFixed(2),
  change: quote["10. change percent"],
  open: Number(quote["02. open"]).toFixed(2),
  previousClose: Number(quote["08. previous close"]).toFixed(2),
  volume: Number(quote["06. volume"]).toLocaleString(),
  positive: !quote["10. change percent"].startsWith("-"),
});
    } catch (err) {
      console.error(err);

      setResult({
        error: "Something went wrong.",
      });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-bold text-blue-500">
          InvestIQ AI
        </h1>

        <button className="bg-blue-600 hover:bg-blue-500 transition px-6 py-3 rounded-xl font-semibold">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center mt-24 px-6">
        <h1 className="text-7xl font-extrabold leading-tight">
          AI-Powered
          <br />
          <span className="text-blue-500">
            Investment Analysis
          </span>
        </h1>

        <p className="mt-8 text-xl text-gray-400 max-w-3xl">
          Analyze stocks, crypto, ETFs and market trends using powerful
          artificial intelligence.
        </p>

        <button className="mt-10 px-10 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl text-xl font-semibold transition shadow-xl shadow-blue-500/30">
          Start Analyzing →
        </button>

        {/* Search */}
        <div className="mt-16 w-full max-w-2xl flex gap-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stocks or crypto (AAPL, TSLA, BTC)"
            className="flex-1 px-5 py-4 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
          />

          <button
  onClick={handleAnalyze}
  disabled={loading}
  className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold disabled:opacity-50"
>
  {loading ? "Analyzing..." : "Analyze"}
</button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-8 text-blue-400 text-xl animate-pulse">
            🔍 Analyzing...
          </div>
        )}

        {/* Error */}
        {!loading && result?.error && (
          <div className="mt-8 bg-red-900/30 border border-red-500 rounded-xl p-6 w-full max-w-xl">
            <h2 className="text-red-400 font-bold text-xl">
              {result.error}
            </h2>
          </div>
        )}

        {/* Results */}
{!loading && result && !result.error && (
  <div
    className={`mt-8 rounded-2xl p-8 w-full max-w-xl border transition-all duration-500 ${
      result.positive
        ? "bg-green-950/30 border-green-500 shadow-2xl shadow-green-500/20"
        : "bg-red-950/30 border-red-500 shadow-2xl shadow-red-500/20"
    }`}
  >
    <h2
      className={`text-4xl font-bold text-center ${
        result.positive ? "text-green-400" : "text-red-400"
      }`}
    >
      {result.positive ? "📈" : "📉"} {result.symbol}
    </h2>

    <div className="mt-8 space-y-5 text-2xl">

      <div className="flex justify-between">
        <span>💰 Price</span>
        <span className="font-bold">${result.price}</span>
      </div>

      <div className="flex justify-between">
        <span>{result.positive ? "📈" : "📉"} Daily Change</span>

        <span
          className={`font-bold ${
            result.positive ? "text-green-400" : "text-red-400"
          }`}
        >
          {result.change}
        </span>
      </div>

      <div className="flex justify-between">
        <span>🚪 Open</span>
        <span>${result.open}</span>
      </div>

      <div className="flex justify-between">
        <span>📅 Previous Close</span>
        <span>${result.previousClose}</span>
      </div>

      <div className="flex justify-between">
        <span>📊 Volume</span>
        <span>{result.volume}</span>
      </div>

    </div>
  </div>
)}
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-12 mt-32 pb-20">
        <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-3">
            📈 Stock Analysis
          </h2>

          <p className="text-gray-400">
            Get AI-powered insights for Apple, Tesla, NVIDIA and thousands of
            stocks.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-3">
            ₿ Crypto Intelligence
          </h2>

          <p className="text-gray-400">
            Analyze Bitcoin, Ethereum and other cryptocurrencies instantly.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-blue-500 transition">
          <h2 className="text-2xl font-bold mb-3">
            🤖 AI Predictions
          </h2>

          <p className="text-gray-400">
            Receive Buy, Hold or Sell recommendations backed by AI.
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
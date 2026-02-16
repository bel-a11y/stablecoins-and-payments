export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Live Dashboard</h1>
        <p className="text-gray-400">
          Live stablecoin market data, volumes, and metrics. Coming in Phase 3.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {["Total Stablecoin Market Cap", "24h Volume", "Active Stablecoins"].map(
          (label) => (
            <div
              key={label}
              className="p-6 rounded-xl border border-gray-800 bg-gray-900"
            >
              <p className="text-sm text-gray-500 mb-1">{label}</p>
              <p className="text-2xl font-bold text-gray-600">--</p>
            </div>
          )
        )}
      </div>

      <div className="p-8 rounded-xl border border-dashed border-gray-700 text-center">
        <p className="text-gray-500">
          CoinGecko and DeFiLlama integrations will be added here.
        </p>
      </div>
    </div>
  );
}

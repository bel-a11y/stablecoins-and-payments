import { getStablecoinData, formatUSD, formatChange } from "@/lib/api";

export default async function DashboardPage() {
  let data;
  try {
    data = await getStablecoinData();
  } catch {
    return (
      <div className="p-8 rounded-xl border border-red-800 bg-red-900/20 text-center">
        <p className="text-red-400">Failed to load stablecoin data. Please try refreshing the page.</p>
      </div>
    );
  }

  const top20 = data.stablecoins.slice(0, 20);
  const top15Chains = data.chains.slice(0, 15);

  // Calculate 24h volume proxy (sum of absolute daily changes)
  const dailyChange = data.stablecoins.reduce(
    (sum, s) => sum + Math.abs(s.circulating - s.circulatingPrevDay),
    0
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Live Dashboard</h1>
        <p className="text-gray-400">
          Live stablecoin market data from DeFiLlama. Updates every 5 minutes.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          label="Total Stablecoin Market Cap"
          value={formatUSD(data.totalMarketCap)}
          sub={formatChange(data.totalMarketCap, data.stablecoins.reduce((s, c) => s + c.circulatingPrevDay, 0)).text + " (24h)"}
        />
        <MetricCard
          label="24h Supply Change"
          value={formatUSD(dailyChange)}
          sub="Absolute change in circulating supply"
        />
        <MetricCard
          label="Active Stablecoins"
          value={data.totalCount.toString()}
          sub="With circulating supply > $0"
        />
      </div>

      {/* Stablecoin Table */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-4">Top 20 Stablecoins by Market Cap</h2>
        <div className="overflow-x-auto rounded-xl border border-gray-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-gray-400 text-left">
                <th className="px-4 py-3 font-medium">#</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium text-right">Market Cap</th>
                <th className="px-4 py-3 font-medium text-right">24h Change</th>
                <th className="px-4 py-3 font-medium text-right">7d Change</th>
                <th className="px-4 py-3 font-medium text-right">30d Change</th>
                <th className="px-4 py-3 font-medium">Type</th>
              </tr>
            </thead>
            <tbody>
              {top20.map((coin, i) => {
                const day = formatChange(coin.circulating, coin.circulatingPrevDay);
                const week = formatChange(coin.circulating, coin.circulatingPrevWeek);
                const month = formatChange(coin.circulating, coin.circulatingPrevMonth);
                return (
                  <tr key={coin.id} className="border-t border-gray-800 hover:bg-gray-900/50">
                    <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-white">{coin.name}</span>
                      <span className="text-gray-500 ml-2">{coin.symbol}</span>
                    </td>
                    <td className="px-4 py-3 text-right text-white font-mono">
                      {formatUSD(coin.circulating)}
                    </td>
                    <td className={`px-4 py-3 text-right font-mono ${day.positive ? "text-green-400" : "text-red-400"}`}>
                      {day.text}
                    </td>
                    <td className={`px-4 py-3 text-right font-mono ${week.positive ? "text-green-400" : "text-red-400"}`}>
                      {week.text}
                    </td>
                    <td className={`px-4 py-3 text-right font-mono ${month.positive ? "text-green-400" : "text-red-400"}`}>
                      {month.text}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-800 text-gray-400">
                        {coin.pegMechanism}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chain Breakdown */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-4">Stablecoin Value by Chain</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {top15Chains.map((chain, i) => {
            const percentage = (chain.totalCirculating / data.totalMarketCap) * 100;
            return (
              <div
                key={chain.name}
                className="p-4 rounded-xl border border-gray-800 bg-gray-900"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">
                    <span className="text-gray-500 mr-2">#{i + 1}</span>
                    {chain.name}
                  </span>
                  <span className="text-sm text-gray-400">{percentage.toFixed(1)}%</span>
                </div>
                <p className="text-lg font-mono text-white">{formatUSD(chain.totalCirculating)}</p>
                {/* Progress bar */}
                <div className="mt-2 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Data Source */}
      <p className="text-xs text-gray-600 text-center">
        Data from DeFiLlama. Cached for 5 minutes.
      </p>
    </div>
  );
}

function MetricCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="p-6 rounded-xl border border-gray-800 bg-gray-900">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{sub}</p>
    </div>
  );
}

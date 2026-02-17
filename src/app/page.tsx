import Link from "next/link";
import { getStablecoinData, formatUSD } from "@/lib/api";

const topics = [
  {
    slug: "stablecoins-and-payments",
    name: "Stablecoins & Payments",
    description: "Cross-border payment rails, stablecoin infrastructure, market data, and regulatory landscape.",
    status: "Active",
    researchCount: 4,
  },
  {
    slug: "dats",
    name: "DATs",
    description: "Digital Asset Tokens — tokenization, real-world assets, and emerging token standards.",
    status: "Coming Soon",
    researchCount: 0,
  },
  {
    slug: "defi-vaults",
    name: "DeFi Vaults",
    description: "Yield strategies, vault mechanisms, risk analysis, and protocol comparisons.",
    status: "Coming Soon",
    researchCount: 0,
  },
];

export default async function Home() {
  let marketCap: string | null = null;
  try {
    const data = await getStablecoinData();
    marketCap = formatUSD(data.totalMarketCap);
  } catch {
    // silently fail — just won't show the number
  }

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="text-center py-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          Welcome...Are you ready to get edumacated?
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          A knowledge base for exploring crypto topics — research, live data, and insights.
          Built for both beginners and experienced crypto users.
        </p>
        {marketCap && (
          <p className="mt-6 text-sm text-gray-500">
            Total stablecoin market cap: <span className="text-white font-semibold">{marketCap}</span>
          </p>
        )}
      </section>

      {/* Topics Grid */}
      <section>
        <h2 className="text-2xl font-semibold text-white mb-6">Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={topic.status === "Active" ? `/topics/${topic.slug}` : "#"}
              className={`block p-6 rounded-xl border transition-all ${
                topic.status === "Active"
                  ? "border-gray-700 bg-gray-900 hover:border-blue-500 hover:bg-gray-800 cursor-pointer"
                  : "border-gray-800 bg-gray-900/50 opacity-60 cursor-default"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{topic.name}</h3>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    topic.status === "Active"
                      ? "bg-green-900/50 text-green-400"
                      : "bg-gray-800 text-gray-500"
                  }`}
                >
                  {topic.status}
                </span>
              </div>
              <p className="text-sm text-gray-400 mb-4">{topic.description}</p>
              {topic.researchCount > 0 && (
                <p className="text-xs text-gray-500">
                  {topic.researchCount} research files
                </p>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/dashboard"
          className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-blue-500 transition-colors text-center"
        >
          <div className="text-2xl mb-2">📊</div>
          <h3 className="font-medium text-white">Live Dashboard</h3>
          <p className="text-xs text-gray-500 mt-1">Market data & metrics</p>
        </Link>
        <Link
          href="/blog"
          className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-blue-500 transition-colors text-center"
        >
          <div className="text-2xl mb-2">📝</div>
          <h3 className="font-medium text-white">Blog</h3>
          <p className="text-xs text-gray-500 mt-1">Articles & insights</p>
        </Link>
        <Link
          href="/topics"
          className="p-4 rounded-lg border border-gray-800 bg-gray-900 hover:border-blue-500 transition-colors text-center"
        >
          <div className="text-2xl mb-2">🔍</div>
          <h3 className="font-medium text-white">Research Library</h3>
          <p className="text-xs text-gray-500 mt-1">Browse all research</p>
        </Link>
      </section>
    </div>
  );
}

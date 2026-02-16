// API functions for fetching stablecoin data from DeFiLlama and CoinGecko

export interface Stablecoin {
  id: string;
  name: string;
  symbol: string;
  geckoId: string | null;
  pegType: string;
  pegMechanism: string;
  circulating: number;
  circulatingPrevDay: number;
  circulatingPrevWeek: number;
  circulatingPrevMonth: number;
  price: number | null;
}

export interface ChainStablecoinData {
  name: string;
  totalCirculating: number;
}

export interface StablecoinOverview {
  stablecoins: Stablecoin[];
  totalMarketCap: number;
  totalCount: number;
  chains: ChainStablecoinData[];
}

// Fetch all stablecoins from DeFiLlama
export async function getStablecoinData(): Promise<StablecoinOverview> {
  const [stablecoinsRes, chainsRes] = await Promise.all([
    fetch("https://stablecoins.llama.fi/stablecoins?includePrices=true", {
      next: { revalidate: 300 }, // cache for 5 minutes
    }),
    fetch("https://stablecoins.llama.fi/stablecoinchains", {
      next: { revalidate: 300 },
    }),
  ]);

  if (!stablecoinsRes.ok || !chainsRes.ok) {
    throw new Error("Failed to fetch stablecoin data");
  }

  const stablecoinsJson = await stablecoinsRes.json();
  const chainsJson = await chainsRes.json();

  // Parse stablecoins
  const stablecoins: Stablecoin[] = stablecoinsJson.peggedAssets
    .map((asset: Record<string, unknown>) => ({
      id: asset.id as string,
      name: asset.name as string,
      symbol: asset.symbol as string,
      geckoId: asset.gecko_id as string | null,
      pegType: asset.pegType as string,
      pegMechanism: asset.pegMechanism as string,
      circulating: (asset.circulating as Record<string, number>)?.peggedUSD ?? 0,
      circulatingPrevDay: (asset.circulatingPrevDay as Record<string, number>)?.peggedUSD ?? 0,
      circulatingPrevWeek: (asset.circulatingPrevWeek as Record<string, number>)?.peggedUSD ?? 0,
      circulatingPrevMonth: (asset.circulatingPrevMonth as Record<string, number>)?.peggedUSD ?? 0,
      price: asset.price as number | null,
    }))
    .filter((s: Stablecoin) => s.circulating > 0)
    .sort((a: Stablecoin, b: Stablecoin) => b.circulating - a.circulating);

  const totalMarketCap = stablecoins.reduce((sum: number, s: Stablecoin) => sum + s.circulating, 0);

  // Parse chains — sort by total stablecoin value
  const chains: ChainStablecoinData[] = chainsJson
    .map((chain: Record<string, unknown>) => ({
      name: chain.name as string,
      totalCirculating: (chain.totalCirculatingUSD as Record<string, number>)?.peggedUSD ?? 0,
    }))
    .filter((c: ChainStablecoinData) => c.totalCirculating > 1_000_000) // only chains with >$1M
    .sort((a: ChainStablecoinData, b: ChainStablecoinData) => b.totalCirculating - a.totalCirculating);

  return {
    stablecoins,
    totalMarketCap,
    totalCount: stablecoins.length,
    chains,
  };
}

// Format large numbers nicely: $1.23B, $456.7M, $12.3K
export function formatUSD(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(1)}K`;
  }
  return `$${value.toFixed(2)}`;
}

// Format percentage change
export function formatChange(current: number, previous: number): { text: string; positive: boolean } {
  if (previous === 0) return { text: "N/A", positive: true };
  const change = ((current - previous) / previous) * 100;
  return {
    text: `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`,
    positive: change >= 0,
  };
}

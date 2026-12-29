import { useEffect, useMemo, useState } from "react";
import { useGetDashboardApiDetailsQuery } from "@/service_slices/dashboard_api_details";

interface MarketCard {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  originalClose: number;
}

const cardStyles = [
  {
    background: "from-indigo-950 via-indigo-800 to-blue-600",
    glow: "bg-blue-400",
  },
  {
    background: "from-emerald-950 via-emerald-800 to-teal-500",
    glow: "bg-emerald-300",
  },
  {
    background: "from-purple-950 via-purple-800 to-fuchsia-600",
    glow: "bg-fuchsia-300",
  },
  {
    background: "from-slate-950 via-slate-800 to-cyan-700",
    glow: "bg-cyan-300",
  },
];

const formatPrice = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });

const DashboardUpperFrame = () => {
  const { data, error, isLoading, isFetching, refetch } =
    useGetDashboardApiDetailsQuery();

  const [marketTick, setMarketTick] = useState(0);

  // Get the latest four market candles.
  const latestCandles = useMemo(() => {
    const cryptoData = data?.["Time Series Crypto (5min)"];

    if (!cryptoData) return [];

    return Object.entries(cryptoData)
      .sort(([timeA], [timeB]) => timeB.localeCompare(timeA))
      .slice(0, 4)
      .map(([time, details]) => {
        const close = Number(details["4. close"]);

        return {
          time,
          open: Number(details["1. open"]),
          high: Number(details["2. high"]),
          low: Number(details["3. low"]),
          close,
          volume: Number(details["5. volume"]),
          originalClose: close,
        };
      })
      .filter((item) =>
        Object.values(item).every((value) =>
          typeof value === "number" ? Number.isFinite(value) : true,
        ),
      );
  }, [data]);

  // Derive simulated prices from the API data and elapsed simulation ticks.
  const marketData = useMemo(
    () =>
      latestCandles.map((item, index) => {
        let close = item.close;
        let high = item.high;
        let low = item.low;

        for (let tick = 1; tick <= marketTick; tick += 1) {
          const randomMovement =
            Math.sin(tick * 12.9898 + index * 78.233) * 0.0015;
          close = Math.max(0, close * (1 + randomMovement));
          high = Math.max(high, close);
          low = Math.min(low, close);
        }

        return { ...item, close, high, low };
      }),
    [latestCandles, marketTick],
  );

  // Simulate live market movement every 5 seconds.
  useEffect(() => {
    if (latestCandles.length === 0) return;

    const interval = window.setInterval(() => {
      setMarketTick((tick) => tick + 1);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [latestCandles.length]);

  if (isLoading) {
    return (
      <div className="p-8 text-center text-slate-500">
        Loading crypto market...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-red-50 p-5 text-red-700">
        <p className="font-semibold">Unable to fetch market data.</p>
        <pre className="my-3 overflow-auto text-xs">
          {JSON.stringify(error, null, 2)}
        </pre>
        <button
          onClick={() => refetch()}
          className="rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="w-full space-y-6 p-4 md:p-6">
      {/* Dashboard Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Crypto Market
            </h2>

            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              ETH / USD
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Market overview · 5-minute candles · Simulated live prices
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-700">
              LIVE SIMULATION
            </span>
          </div>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            {isFetching ? "Refreshing..." : "↻ Refresh"}
          </button>
        </div>
      </div>

      {/* Market Cards */}
      {marketData.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {marketData.map((item, index) => {
            const isPositive = item.close >= item.originalClose;

            const changePercent =
              item.originalClose > 0
                ? ((item.close - item.originalClose) / item.originalClose) * 100
                : 0;

            const style = cardStyles[index];

            return (
              <div
                key={item.time}
                className={`group relative isolate overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br ${style.background} p-5 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                {/* Glossy effects */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full ${style.glow} opacity-20 blur-3xl transition duration-500 group-hover:scale-150`}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/20" />

                <div className="relative z-10">
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-widest text-white/60">
                        ETH / USD
                      </p>

                      <p className="mt-1 text-sm font-semibold text-white/90">
                        Market Candle {index + 1}
                      </p>
                    </div>

                    <span className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold backdrop-blur-md">
                      {isPositive ? "▲ BULLISH" : "▼ BEARISH"}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mt-7">
                    <p className="text-xs text-white/60">
                      Simulated Current Price
                    </p>

                    <h3 className="mt-2 text-3xl font-bold tracking-tight tabular-nums">
                      ${formatPrice(item.close)}
                    </h3>

                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className={`rounded-lg px-2 py-1 text-xs font-bold ${
                          isPositive
                            ? "bg-emerald-400/20 text-emerald-200"
                            : "bg-red-400/20 text-red-200"
                        }`}
                      >
                        {changePercent >= 0 ? "+" : ""}
                        {changePercent.toFixed(3)}%
                      </span>

                      <span className="text-xs text-white/50">
                        Since original close
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="my-5 border-t border-white/15" />

                  {/* OHLC Data */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                    <div>
                      <p className="text-xs text-white/50">OPEN</p>
                      <p className="mt-1 text-sm font-semibold tabular-nums">
                        ${formatPrice(item.open)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-white/50">HIGH</p>
                      <p className="mt-1 text-sm font-semibold text-emerald-200 tabular-nums">
                        ${formatPrice(item.high)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-white/50">LOW</p>
                      <p className="mt-1 text-sm font-semibold text-red-200 tabular-nums">
                        ${formatPrice(item.low)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-white/50">VOLUME</p>
                      <p className="mt-1 text-sm font-semibold tabular-nums">
                        {item.volume.toLocaleString("en-US")}
                      </p>
                    </div>
                  </div>

                  {/* Timestamp */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                    <span className="text-xs text-white/50">Candle Time</span>

                    <span className="text-xs font-semibold text-white/90">
                      {item.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
          No market data available.
        </div>
      )}

      <p className="text-xs text-slate-400">
        Demo visualization: prices are simulated locally every 5 seconds.
        Historical OHLC and volume values come from Alpha Vantage.
      </p>
    </section>
  );
};

export default DashboardUpperFrame;

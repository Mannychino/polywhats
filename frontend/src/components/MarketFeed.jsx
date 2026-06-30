import { useState, useEffect } from "react";

const POLYMARKET_API = "https://gamma-api.polymarket.com/markets";

export default function MarketFeed({ onSelect }) {
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function fetchMarkets() {
      try {
        const res = await fetch(
          `${POLYMARKET_API}?active=true&closed=false&limit=20&order=volume&ascending=false`
        );
        const data = await res.json();
        const parsed = data
          .filter((m) => m.question && m.outcomePrices)
          .map((m, i) => {
            let prices = [];
            let outcomes = [];
            try { prices = typeof m.outcomePrices === "string" ? JSON.parse(m.outcomePrices) : m.outcomePrices; } catch (_) {}
            try { outcomes = typeof m.outcomes === "string" ? JSON.parse(m.outcomes) : (m.outcomes || ["Yes", "No"]); } catch (_) { outcomes = ["Yes", "No"]; }
            return {
              index: i + 1,
              id: m.id || m.conditionId,
              question: m.question,
              outcomes,
              prices: prices.map((p) => (parseFloat(p) * 100).toFixed(1)),
              volume: m.volume ? `$${(parseFloat(m.volume) / 1000).toFixed(1)}k` : "$0",
              endDate: m.endDate ? m.endDate.split("T")[0] : "TBD",
              category: m.category || "general",
            };
          });
        setMarkets(parsed);
      } catch (err) {
        setError("Failed to load markets. Try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchMarkets();
  }, []);

  const categories = ["all", ...new Set(markets.map((m) => m.category))];
  const filtered = filter === "all" ? markets : markets.filter((m) => m.category === filter);

  if (loading) return (
    <div style={{ textAlign: "center", padding: "60px", color: "#666" }}>
      Loading markets...
    </div>
  );

  if (error) return (
    <div style={{ textAlign: "center", padding: "60px", color: "#f87171" }}>
      {error}
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#fff", marginBottom: "6px" }}>
          Live Markets 🔮
        </h1>
        <p style={{ fontSize: "14px", color: "#666" }}>
          Bet on real-world events. Powered by Polymarket.
        </p>
      </div>

      {/* Category filters */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "6px 14px", borderRadius: "20px", border: "1px solid",
              borderColor: filter === cat ? "#7F77DD" : "#333",
              background: filter === cat ? "#7F77DD22" : "transparent",
              color: filter === cat ? "#7F77DD" : "#888",
              fontSize: "12px", fontWeight: "500", cursor: "pointer",
              textTransform: "capitalize"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Market cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {filtered.map((market) => (
          <MarketCard key={market.id} market={market} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

function MarketCard({ market, onSelect }) {
  const yesPrice = parseFloat(market.prices[0]) || 50;
  const noPrice = parseFloat(market.prices[1]) || 50;

  return (
    <div
      onClick={() => onSelect(market)}
      style={{
        background: "#161616", border: "1px solid #222", borderRadius: "12px",
        padding: "16px 20px", cursor: "pointer", transition: "border-color 0.15s",
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = "#7F77DD"}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = "#222"}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
        <div style={{ flex: 1 }}>
          <span style={{
            fontSize: "10px", fontWeight: "500", color: "#7F77DD",
            textTransform: "uppercase", letterSpacing: "0.5px"
          }}>
            {market.category}
          </span>
          <p style={{ fontSize: "15px", fontWeight: "500", color: "#f0f0f0", margin: "4px 0 12px", lineHeight: "1.4" }}>
            {market.question}
          </p>

          {/* Odds bar */}
          <div style={{ display: "flex", height: "6px", borderRadius: "3px", overflow: "hidden", marginBottom: "8px" }}>
            <div style={{ width: `${yesPrice}%`, background: "#1D9E75" }} />
            <div style={{ width: `${noPrice}%`, background: "#D85A30" }} />
          </div>

          <div style={{ display: "flex", gap: "16px", fontSize: "12px" }}>
            <span style={{ color: "#1D9E75", fontWeight: "500" }}>Yes {yesPrice}%</span>
            <span style={{ color: "#D85A30", fontWeight: "500" }}>No {noPrice}%</span>
          </div>
        </div>

        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontSize: "13px", fontWeight: "600", color: "#fff" }}>{market.volume}</div>
          <div style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>volume</div>
          <div style={{ fontSize: "11px", color: "#555", marginTop: "8px" }}>ends {market.endDate}</div>
        </div>
      </div>
    </div>
  );
}
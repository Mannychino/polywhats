import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import MarketFeed from "./components/MarketFeed.jsx";
import MarketDetail from "./components/MarketDetail.jsx";
import Profile from "./components/Profile.jsx";

export default function App() {
  const { publicKey } = useWallet();
  const [page, setPage] = useState("feed");
  const [selectedMarket, setSelectedMarket] = useState(null);

  function navigate(to, data = null) {
    setPage(to);
    if (data) setSelectedMarket(data);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f" }}>
      {/* Navbar */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 24px", borderBottom: "1px solid #222",
        position: "sticky", top: 0, background: "#0f0f0f", zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <span
            onClick={() => navigate("feed")}
            style={{ fontSize: "18px", fontWeight: "700", color: "#fff", cursor: "pointer" }}
          >
            PolyWhats 🔮
          </span>
          <span
            onClick={() => navigate("feed")}
            style={{ fontSize: "14px", color: page === "feed" ? "#fff" : "#666", cursor: "pointer" }}
          >
            Markets
          </span>
          {publicKey && (
            <span
              onClick={() => navigate("profile")}
              style={{ fontSize: "14px", color: page === "profile" ? "#fff" : "#666", cursor: "pointer" }}
            >
              Profile
            </span>
          )}
        </div>
        <WalletMultiButton style={{ fontSize: "13px" }} />
      </nav>

      {/* Pages */}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>
        {page === "feed" && (
          <MarketFeed onSelect={(market) => navigate("market", market)} />
        )}
        {page === "market" && selectedMarket && (
          <MarketDetail market={selectedMarket} onBack={() => navigate("feed")} />
        )}
        {page === "profile" && publicKey && (
          <Profile publicKey={publicKey.toString()} />
        )}
      </main>
    </div>
  );
}
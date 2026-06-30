import { useState } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { SystemProgram, Transaction, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";
import Comments from "./Comments.jsx";

const HOT_WALLET = "11111111111111111111111111111111"; // replace with your devnet wallet address

export default function MarketDetail({ market, onBack }) {
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();
  const [side, setSide] = useState(null);
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const yesPrice = parseFloat(market.prices[0]) || 50;
  const noPrice = parseFloat(market.prices[1]) || 50;

  async function placeBet() {
    if (!publicKey) return setStatus("Connect your wallet first.");
    if (!side) return setStatus("Pick Yes or No.");
    if (!amount || parseFloat(amount) <= 0) return setStatus("Enter a valid amount.");

    setLoading(true);
    setStatus("Waiting for wallet approval...");

    try {
      const lamports = parseFloat(amount) * LAMPORTS_PER_SOL;
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: new PublicKey(HOT_WALLET),
          lamports,
        })
      );

      const signature = await sendTransaction(transaction, connection);
      await connection.confirmTransaction(signature, "confirmed");

      setStatus(`✅ Bet confirmed! Tx: ${signature.slice(0, 16)}...`);
      setAmount("");
      setSide(null);
    } catch (err) {
      setStatus(`❌ ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Back */}
      <button
        onClick={onBack}
        style={{ background: "none", border: "none", color: "#666", fontSize: "14px", marginBottom: "20px", cursor: "pointer" }}
      >
        ← Back to markets
      </button>

      {/* Market header */}
      <div style={{ background: "#161616", border: "1px solid #222", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
        <span style={{ fontSize: "11px", color: "#7F77DD", textTransform: "uppercase", letterSpacing: "0.5px" }}>
          {market.category}
        </span>
        <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#fff", margin: "8px 0 16px", lineHeight: "1.4" }}>
          {market.question}
        </h2>

        {/* Odds bars */}
        <div style={{ display: "flex", height: "8px", borderRadius: "4px", overflow: "hidden", marginBottom: "10px" }}>
          <div style={{ width: `${yesPrice}%`, background: "#1D9E75" }} />
          <div style={{ width: `${noPrice}%`, background: "#D85A30" }} />
        </div>
        <div style={{ display: "flex", gap: "20px", fontSize: "14px", marginBottom: "20px" }}>
          <span style={{ color: "#1D9E75", fontWeight: "600" }}>Yes {yesPrice}%</span>
          <span style={{ color: "#D85A30", fontWeight: "600" }}>No {noPrice}%</span>
          <span style={{ color: "#555", marginLeft: "auto" }}>Vol {market.volume} · Ends {market.endDate}</span>
        </div>

        {/* Bet UI */}
        <div style={{ borderTop: "1px solid #222", paddingTop: "16px" }}>
          <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
            <button
              onClick={() => setSide("yes")}
              style={{
                flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid",
                borderColor: side === "yes" ? "#1D9E75" : "#333",
                background: side === "yes" ? "#1D9E7522" : "transparent",
                color: side === "yes" ? "#1D9E75" : "#888",
                fontWeight: "600", fontSize: "14px"
              }}
            >
              Yes {yesPrice}%
            </button>
            <button
              onClick={() => setSide("no")}
              style={{
                flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid",
                borderColor: side === "no" ? "#D85A30" : "#333",
                background: side === "no" ? "#D85A3022" : "transparent",
                color: side === "no" ? "#D85A30" : "#888",
                fontWeight: "600", fontSize: "14px"
              }}
            >
              No {noPrice}%
            </button>
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="number"
              placeholder="Amount in SOL e.g. 0.5"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                flex: 1, padding: "10px 14px", borderRadius: "8px",
                border: "1px solid #333", background: "#0f0f0f",
                color: "#fff", fontSize: "14px", outline: "none"
              }}
            />
            <button
              onClick={placeBet}
              disabled={loading}
              style={{
                padding: "10px 20px", borderRadius: "8px", border: "none",
                background: loading ? "#333" : "#7F77DD",
                color: "#fff", fontWeight: "600", fontSize: "14px"
              }}
            >
              {loading ? "..." : "Bet"}
            </button>
          </div>

          {status && (
            <p style={{ marginTop: "10px", fontSize: "13px", color: status.startsWith("✅") ? "#1D9E75" : "#f87171" }}>
              {status}
            </p>
          )}

          {!publicKey && (
            <p style={{ marginTop: "10px", fontSize: "13px", color: "#666" }}>
              Connect your wallet to place a bet.
            </p>
          )}
        </div>
      </div>

      {/* Comments */}
      <Comments marketId={market.id} publicKey={publicKey?.toString()} />
    </div>
  );
}
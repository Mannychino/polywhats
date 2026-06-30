export default function Profile({ publicKey }) {
  const short = publicKey.slice(0, 6) + "..." + publicKey.slice(-4);

  const stats = [
    { label: "Total volume", value: "$0.00" },
    { label: "Win rate", value: "—" },
    { label: "Profit / Loss", value: "$0.00" },
    { label: "Open bets", value: "0" },
    { label: "Markets judged", value: "0" },
    { label: "Disputes lost", value: "0" },
  ];

  return (
    <div style={{ maxWidth: "500px" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#fff", marginBottom: "20px" }}>
        Profile
      </h2>

      <div style={{ background: "#161616", border: "1px solid #222", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
          <div style={{
            width: "52px", height: "52px", borderRadius: "50%",
            background: "#7F77DD", display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: "18px", fontWeight: "700", color: "#fff"
          }}>
            {short.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: "15px", fontWeight: "600", color: "#fff" }}>{short}</div>
            <div style={{ fontSize: "12px", color: "#555", marginTop: "2px", fontFamily: "monospace" }}>
              {publicKey.slice(0, 20)}...
            </div>
          </div>
        </div>

        {stats.map((s) => (
          <div key={s.label} style={{
            display: "flex", justifyContent: "space-between",
            padding: "10px 0", borderTop: "1px solid #1a1a1a",
            fontSize: "13px"
          }}>
            <span style={{ color: "#666" }}>{s.label}</span>
            <span style={{ color: "#fff", fontWeight: "500" }}>{s.value}</span>
          </div>
        ))}
      </div>

      <div style={{
        background: "#161616", border: "1px solid #333", borderRadius: "10px",
        padding: "12px 16px", fontSize: "13px", color: "#666"
      }}>
        🔮 Place your first bet to start building your profile.
      </div>
    </div>
  );
}
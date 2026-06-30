import { useState } from "react";

export default function Comments({ marketId, publicKey }) {
  const [comments, setComments] = useState([
    { id: 1, handle: "tunde_a", text: "Polling average has shifted 3pts. This trend holds.", position: "YES", time: "2h ago", color: "#1D9E75" },
    { id: 2, handle: "amaka_eth", text: "Incumbent approval rating is a better predictor than early polling.", position: "NO", time: "5h ago", color: "#D85A30" },
    { id: 3, handle: "chidi_99", text: "Watching swing state fundraising numbers closely.", position: null, time: "1d ago", color: "#7F77DD" },
  ]);
  const [text, setText] = useState("");

  function postComment() {
    if (!text.trim() || !publicKey) return;
    setComments([
      {
        id: Date.now(),
        handle: publicKey.slice(0, 6) + "..." + publicKey.slice(-4),
        text: text.trim(),
        position: null,
        time: "just now",
        color: "#BA7517"
      },
      ...comments
    ]);
    setText("");
  }

  return (
    <div style={{ background: "#161616", border: "1px solid #222", borderRadius: "12px", padding: "20px" }}>
      <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#fff", marginBottom: "16px" }}>
        Comments
      </h3>

      {/* Input */}
      {publicKey ? (
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && postComment()}
            placeholder="Share your take..."
            style={{
              flex: 1, padding: "10px 14px", borderRadius: "8px",
              border: "1px solid #333", background: "#0f0f0f",
              color: "#fff", fontSize: "13px", outline: "none"
            }}
          />
          <button
            onClick={postComment}
            style={{
              padding: "10px 16px", borderRadius: "8px", border: "none",
              background: "#7F77DD", color: "#fff", fontWeight: "600", fontSize: "13px"
            }}
          >
            Post
          </button>
        </div>
      ) : (
        <p style={{ fontSize: "13px", color: "#555", marginBottom: "16px" }}>
          Connect wallet to comment.
        </p>
      )}

      {/* Comment list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {comments.map((c) => (
          <div key={c.id} style={{ display: "flex", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
              background: c.color, display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "11px", fontWeight: "600", color: "#fff"
            }}>
              {c.handle.slice(0, 2).toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "3px" }}>
                <span style={{ fontSize: "13px", fontWeight: "500", color: "#fff" }}>{c.handle}</span>
                {c.position && (
                  <span style={{
                    fontSize: "10px", fontWeight: "500", padding: "1px 6px", borderRadius: "8px",
                    background: c.position === "YES" ? "#1D9E7522" : "#D85A3022",
                    color: c.position === "YES" ? "#1D9E75" : "#D85A30"
                  }}>
                    {c.position}
                  </span>
                )}
                <span style={{ fontSize: "11px", color: "#444", marginLeft: "auto" }}>{c.time}</span>
              </div>
              <p style={{ fontSize: "13px", color: "#aaa", lineHeight: "1.5" }}>{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
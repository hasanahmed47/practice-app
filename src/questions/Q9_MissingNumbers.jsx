import { useState } from "react";

export default function Q9_MissingNumbers({ onSolve }) {
  const [input, setInput] = useState("1, 2, 4, 6, 7, 9, 10");
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);

  const run = () => {
    const arr = input
      .split(",")
      .map(n => Number(n.trim()))
      .filter(n => !isNaN(n))
      .sort((a, b) => a - b);
    if (arr.length < 2) { setResult({ error: "Need at least 2 numbers" }); setRan(true); return; }
    const min = arr[0];
    const max = arr[arr.length - 1];
    const full = Array.from({ length: max - min + 1 }, (_, i) => i + min);
    const missing = full.filter(n => !arr.includes(n));
    setResult({ missing, full, arr });
    setRan(true);
    onSolve();
  };

  return (
    <div>
      <div className="q-section">
        <span className="q-label">Array with Gaps</span>
        <input className="q-input" value={input} onChange={e => setInput(e.target.value)} />
      </div>
      <div className="q-actions">
        <button className="btn btn-primary" onClick={run}>▶ Find Missing</button>
      </div>

      {ran && result && !result.error && (
        <div style={{ marginTop: 14 }}>
          <span className="q-label">Missing Numbers</span>
          <div className="q-output" style={{ color: "var(--error)", fontWeight: 700, marginBottom: 14 }}>
            {result.missing.length ? JSON.stringify(result.missing) : "✓ No missing numbers!"}
          </div>

          <span className="q-label">Visual Map</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: 12, background: "var(--surface2)", borderRadius: 8, border: "1px solid var(--border)" }}>
            {result.full.map(n => {
              const isMissing = result.missing.includes(n);
              return (
                <span key={n} style={{
                  padding: "5px 12px", borderRadius: 6, fontSize: "0.82rem",
                  fontFamily: "var(--font-mono)", fontWeight: 700,
                  background: isMissing ? "rgba(255,106,158,0.15)" : "rgba(106,255,212,0.1)",
                  color: isMissing ? "var(--error)" : "var(--success)",
                  border: `1px solid ${isMissing ? "rgba(255,106,158,0.4)" : "rgba(106,255,212,0.25)"}`,
                  position: "relative",
                }}>
                  {n}
                  {isMissing && <span style={{ position: "absolute", top: -6, right: -4, fontSize: "0.6rem", color: "var(--error)" }}>✕</span>}
                </span>
              );
            })}
          </div>
          <div style={{ marginTop: 8, fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            <span style={{ color: "var(--success)", marginRight: 12 }}>■ Present</span>
            <span style={{ color: "var(--error)" }}>■ Missing</span>
          </div>
        </div>
      )}

      {ran && result?.error && (
        <div className="auth-error" style={{ marginTop: 12 }}>{result.error}</div>
      )}

      <div className="q-code">
        <span className="kw">const</span> full = Array.<span className="fn">from</span>(&#123;length: max - min + 1&#125;, (_, i) =&gt; i + min);<br />
        <span className="kw">const</span> missing = full.<span className="fn">filter</span>(n =&gt; !arr.<span className="fn">includes</span>(n));<br />
        <span className="cm">// Finds all gaps between min and max</span>
      </div>
    </div>
  );
}

import { useState } from "react";

export default function Q8_ArraySum({ onSolve }) {
  const [input, setInput] = useState("5, 10, 15, 20, 25");
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);

  const run = () => {
    const arr = input.split(",").map(n => Number(n.trim())).filter(n => !isNaN(n));
    const sum = arr.reduce((acc, n) => acc + n, 0);
    setResult({ sum, arr });
    setRan(true);
    onSolve();
  };

  return (
    <div>
      <div className="q-section">
        <span className="q-label">Input Array</span>
        <input className="q-input" value={input} onChange={e => setInput(e.target.value)} />
      </div>
      <div className="q-actions">
        <button className="btn btn-primary" onClick={run}>▶ Run</button>
      </div>
      {ran && result && (
        <div style={{ marginTop: 14 }}>
          <span className="q-label">Sum</span>
          <div className="q-output" style={{ fontSize: "2rem", fontWeight: 800, color: "var(--accent3)" }}>
            {result.sum}
          </div>
          <div style={{ marginTop: 8, fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            {result.arr.join(" + ")} = <strong style={{ color: "var(--accent3)" }}>{result.sum}</strong>
          </div>
        </div>
      )}
      <div className="q-code">
        <span className="kw">const</span> sum = arr.<span className="fn">reduce</span>((acc, n) =&gt; acc + n, 0);<br />
        <span className="cm">// Adds all numbers: accumulator starts at 0</span>
      </div>
    </div>
  );
}

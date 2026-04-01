import { useState } from "react";

export default function Q3_EvenOdd({ onSolve }) {
  const [input, setInput] = useState("1, 2, 3, 4, 5, 6, 7, 8, 9, 10");
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);

  const run = () => {
    const arr = input
      .split(",")
      .map((n) => Number(n.trim()))
      .filter((n) => !isNaN(n));

    const evens = arr.filter((n) => n % 2 === 0);
    const odds = arr.filter((n) => n % 2 !== 0);

    setResult({ evens, odds });
    setRan(true);

    // ✅ FIX: prevent crash
    if (onSolve) onSolve();
  };

  return (
    <div>
      <div className="q-section">
        <span className="q-label">Input Array</span>
        <input
          className="q-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      <div className="q-actions">
        <button className="btn btn-primary" onClick={run}>
          ▶ Run
        </button>
      </div>

      {ran && result && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            marginTop: 14,
          }}
        >
          <div>
            <span className="q-label">Even Numbers</span>
            <div className="q-output" style={{ color: "#6affd4" }}>
              {result.evens.join(", ")}
            </div>
          </div>

          <div>
            <span className="q-label">Odd Numbers</span>
            <div className="q-output" style={{ color: "#ff6a9e" }}>
              {result.odds.join(", ")}
            </div>
          </div>
        </div>
      )}

      <div className="q-code">
        <span className="kw">const</span> evens = arr.
        <span className="fn">filter</span>(n =&gt; n % 2 === 0);
        <br />
        <span className="kw">const</span> odds = arr.
        <span className="fn">filter</span>(n =&gt; n % 2 !== 0);
      </div>
    </div>
  );
}
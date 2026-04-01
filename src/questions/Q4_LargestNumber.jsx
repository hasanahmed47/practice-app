import { useState } from "react";

export default function Q4_LargestNumber({ onSolve }) {
  const [input, setInput] = useState("3, 67, 12, 99, 45, 7");
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);

  const run = () => {
    const arr = input
      .split(",")
      .map((n) => Number(n.trim()))
      .filter((n) => !isNaN(n));

    if (!arr.length) {
      setResult("Empty array");
      setRan(true);
      return;
    }

    const largest = Math.max(...arr);

    setResult({ largest, arr });
    setRan(true);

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

      {ran && result && typeof result === "object" && (
        <div className="q-section" style={{ marginTop: 14 }}>
          <span className="q-label">Largest Number</span>

          <div
            className="q-output"
            style={{
              fontSize: "1.6rem",
              fontWeight: 800,
              color: "var(--accent)",
            }}
          >
            {result.largest}
          </div>

          <div
            style={{
              marginTop: 8,
              fontSize: "0.78rem",
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            from array: [{result.arr.join(", ")}]
          </div>
        </div>
      )}

      <div className="q-code">
        <span className="kw">const</span> largest ={" "}
        <span className="fn">Math.max</span>(...arr);
        <br />
        <span className="cm">
          {"// Also: arr.reduce((a, b) => a > b ? a : b)"}
        </span>
      </div>
    </div>
  );
}
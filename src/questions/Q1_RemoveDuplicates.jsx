import { useState } from "react";

export default function Q1_RemoveDuplicates({ onSolve }) {
  const [input, setInput] = useState("1, 2, 2, 3, 4, 4, 5");
  const [result, setResult] = useState("");
  const [ran, setRan] = useState(false);

  const run = () => {
    const arr = input
      .split(",")
      .map(n => Number(n.trim()))
      .filter(n => !isNaN(n));

    setResult(JSON.stringify([...new Set(arr)]));
    setRan(true);
    onSolve?.();
  };

  return (
    <div>
      <div className="q-section">
        <span className="q-label">Input Array (comma-separated)</span>
        <input
          className="q-input"
          value={input}
          onChange={e => {
            setInput(e.target.value);
            setRan(false);
          }}
        />
      </div>

      <div className="q-actions">
        <button className="btn btn-primary" onClick={run}>▶ Run</button>
      </div>

      {ran && (
        <div className="q-section" style={{ marginTop: 14 }}>
          <span className="q-label">Output</span>
          <div className="q-output">{result}</div>
        </div>
      )}

      <div className="q-code">
        <span className="kw">const</span> unique = [...new <span className="fn">Set</span>(arr)];<br />
        <span className="cm">// Output: [1, 2, 3, 4, 5]</span>
      </div>
    </div>
  );
}
import { useState } from "react";

export default function Q6_Capitalize({ onSolve }) {
  const [input, setInput] = useState("hello my name is Hasan Ahmed");
  const [result, setResult] = useState("");
  const [ran, setRan] = useState(false);

  const run = () => {
    const capitalized = input
      .split(" ")
      .map(word =>
        word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ""
      )
      .join(" ");

    setResult(capitalized);
    setRan(true);

    // ✅ safe call
    if (onSolve) onSolve();
  };

  return (
    <div>
      <div className="q-section">
        <span className="q-label">Input String</span>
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

      {ran && (
        <div className="q-section" style={{ marginTop: 14 }}>
          <span className="q-label">Capitalized</span>
          <div className="q-output">{result}</div>
        </div>
      )}

      <div className="q-code">
        <span className="kw">const</span> result = str.split(' ')<br />
        &nbsp;&nbsp;.map(w =&gt; w.charAt(0).toUpperCase() + w.slice(1))<br />
        &nbsp;&nbsp;.join(' ');
      </div>
    </div>
  );
}
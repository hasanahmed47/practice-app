import { useState } from "react";

export default function Q2_ReverseString({ onSolve }) {
  const [input, setInput] = useState("Hello World");
  const [result, setResult] = useState("");
  const [ran, setRan] = useState(false);

  const run = () => {
    const reversed = input.split("").reverse().join("");
    setResult(reversed);
    setRan(true);
    onSolve();
  };

  return (
    <div>
      <div className="q-section">
        <span className="q-label">Input String</span>
        <input className="q-input" value={input} onChange={e => setInput(e.target.value)} />
      </div>
      <div className="q-actions">
        <button className="btn btn-primary" onClick={run}>▶ Run</button>
      </div>
      {ran && (
        <div className="q-section" style={{marginTop:14}}>
          <span className="q-label">Reversed</span>
          <div className="q-output">{result}</div>
        </div>
      )}
      <div className="q-code">
        <span className="kw">const</span> str = <span className="str">"Hello World"</span>;<br/>
        <span className="kw">const</span> reversed = str.<span className="fn">split</span>(<span className="str">""</span>).<span className="fn">reverse</span>().<span className="fn">join</span>(<span className="str">""</span>);<br/>
        <span className="cm">// Output: "dlroW olleH"</span>
      </div>
    </div>
  );
}

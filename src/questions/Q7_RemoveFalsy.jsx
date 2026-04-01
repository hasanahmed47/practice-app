import { useState } from "react";

export default function Q7_RemoveFalsy({ onSolve }) {
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);

  const SAMPLE = [0, 1, false, 2, "", 3, null, undefined, NaN, 4, "hello"];

  const run = () => {
    const cleaned = SAMPLE.filter(Boolean);
    setResult(cleaned);
    setRan(true);
    onSolve();
  };

  const display = (v) => {
    if (v === null) return "null";
    if (v === undefined) return "undefined";
    if (typeof v === "string") return `"${v}"`;
    return String(v);
  };

  return (
    <div>
      <div className="q-section">
        <span className="q-label">Original Array</span>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,padding:"12px",background:"var(--surface2)",borderRadius:"var(--radius-sm)",border:"1px solid var(--border)"}}>
          {SAMPLE.map((v, i) => {
            const isFalsy = !v && v !== 0 || v === 0 || v === false || v === "" || v === null || v !== v;
            const realFalsy = !v;
            return (
              <span key={i} style={{
                padding:"3px 10px",borderRadius:6,fontSize:"0.8rem",fontFamily:"var(--font-mono)",
                background: realFalsy ? "rgba(255,106,158,0.12)" : "rgba(106,255,212,0.1)",
                color: realFalsy ? "var(--error)" : "var(--success)",
                border: `1px solid ${realFalsy ? "rgba(255,106,158,0.3)" : "rgba(106,255,212,0.2)"}`,
                textDecoration: realFalsy ? "line-through" : "none"
              }}>
                {display(v)}
              </span>
            );
          })}
        </div>
      </div>
      <div className="q-actions">
        <button className="btn btn-primary" onClick={run}>▶ Filter(Boolean)</button>
      </div>
      {ran && (
        <div className="q-section" style={{marginTop:14}}>
          <span className="q-label">Cleaned Array (truthy only)</span>
          <div className="q-output">[{result.map(display).join(", ")}]</div>
        </div>
      )}
      <div className="q-code">
        <span className="kw">const</span> arr = [0, 1, <span className="kw">false</span>, 2, <span className="str">""</span>, 3, <span className="kw">null</span>, ...];<br/>
        <span className="kw">const</span> cleaned = arr.<span className="fn">filter</span>(<span className="fn">Boolean</span>);<br/>
        <span className="cm">// Output: [1, 2, 3, 4, "hello"]</span>
      </div>
    </div>
  );
}

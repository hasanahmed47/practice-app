import { useState } from "react";

export default function Q5_Vowels({ onSolve }) {
  const [input, setInput] = useState("JavaScript is awesome");
  const [result, setResult] = useState(null);
  const [ran, setRan] = useState(false);

  const run = () => {
    const vowels = input.match(/[aeiouAEIOU]/g) || [];
    const counts = {};
    vowels.forEach(v => { counts[v.toLowerCase()] = (counts[v.toLowerCase()] || 0) + 1; });
    setResult({ total: vowels.length, vowels, counts });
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
      {ran && result && (
        <div style={{marginTop:14}}>
          <div style={{display:"grid",gridTemplateColumns:"auto 1fr",gap:12,alignItems:"center",marginBottom:14}}>
            <div style={{textAlign:"center",background:"rgba(124,106,255,0.1)",borderRadius:12,padding:"16px 24px",border:"1px solid rgba(124,106,255,0.2)"}}>
              <div style={{fontSize:"2.4rem",fontWeight:800,color:"var(--accent)",fontFamily:"var(--font-mono)"}}>{result.total}</div>
              <div style={{fontSize:"0.72rem",color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:"0.06em"}}>Total Vowels</div>
            </div>
            <div>
              {Object.entries(result.counts).map(([v, c]) => (
                <div key={v} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid var(--border)"}}>
                  <span style={{fontFamily:"var(--font-mono)",color:"var(--accent3)",fontSize:"0.9rem"}}>'{v}'</span>
                  <span style={{fontFamily:"var(--font-mono)",color:"var(--text-muted)",fontSize:"0.85rem"}}>× {c}</span>
                </div>
              ))}
            </div>
          </div>
          <span className="q-label">Found Vowels</span>
          <div className="q-output">[{result.vowels.map(v => `'${v}'`).join(", ")}]</div>
        </div>
      )}
      <div className="q-code">
        <span className="kw">const</span> vowels = str.<span className="fn">match</span>(<span className="str">/[aeiouAEIOU]/g</span>) || [];<br/>
        <span className="kw">const</span> count = vowels.length; <span className="cm">// total count</span>
      </div>
    </div>
  );
}

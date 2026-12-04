import React, { useMemo, useState } from 'react';

const TRANSITIONS = {
  q0: { '0': 'q1', '1': 'q0' },
  q1: { '0': 'q1', '1': 'q2' },
  q2: { '0': 'q1', '1': 'q0' }
};

export default function DFALab() {
  const [input, setInput] = useState('1101');
  const [position, setPosition] = useState(0);
  const [running, setRunning] = useState(false);
  const valid = /^[01]*$/.test(input) && input.length <= 64;
  const trace = useMemo(() => {
    let state = 'q0';
    const rows = [{ index: 0, symbol: 'Start', from: '—', to: state }];
    for (let index = 0; index < input.length; index++) {
      const symbol = input[index];
      const next = TRANSITIONS[state][symbol];
      rows.push({ index: index + 1, symbol, from: state, to: next });
      state = next;
    }
    return { rows, final: state, accepted: state === 'q2' };
  }, [input]);
  const current = trace.rows[Math.min(position, trace.rows.length - 1)];

  const run = () => { setPosition(trace.rows.length - 1); setRunning(true); };
  const reset = () => { setPosition(0); setRunning(false); };

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE THEORY OF COMPUTATION STUDIO</div>
    <h3>Deterministic finite automaton (DFA) simulator</h3>
    <p className="muted">This DFA accepts binary strings that end with <code>01</code>. Follow the state transitions one symbol at a time, then inspect the final acceptance decision.</p>
    <label htmlFor="nova-dfa-input">Binary input string</label>
    <input id="nova-dfa-input" value={input} onChange={event => { setInput(event.target.value); reset(); }} placeholder="e.g. 1101" />
    {!valid && <p className="api-error" role="alert">Use only 0 and 1, with at most 64 symbols.</p>}
    {valid && <>
      <div className="algorithm-metrics">
        <span>Current state <b>{current.to}</b></span>
        <span>Input position <b>{position} / {input.length}</b></span>
        <span>Accepting state <b>q2</b></span>
      </div>
      <div className="logic-input">
        {['q0', 'q1', 'q2'].map(state => <div className="saved-note" key={state}>
          <b>{state}{state === 'q2' ? ' · accepting' : ''}</b>
          <small>{state === 'q0' ? 'No useful suffix yet' : state === 'q1' ? 'Current suffix is 0' : 'Current suffix is 01'}</small>
        </div>)}
      </div>
      <div className="lab-actions">
        <button className="secondary" onClick={() => setPosition(value => Math.max(0, value - 1))} disabled={position === 0}>Previous symbol</button>
        <button className="primary" onClick={() => setPosition(value => Math.min(trace.rows.length - 1, value + 1))} disabled={position >= trace.rows.length - 1}>Next symbol</button>
        <button className="secondary" onClick={run}>Run to end</button>
        <button className="secondary" onClick={reset}>Reset</button>
      </div>
      <div className="lesson-table-wrap">
        <table className="lesson-table">
          <thead><tr><th>Position</th><th>Read</th><th>From</th><th>To</th></tr></thead>
          <tbody>{trace.rows.slice(0, position + 1).map(row => <tr key={row.index}><td>{row.index}</td><td>{row.symbol}</td><td>{row.from}</td><td>{row.to}</td></tr>)}</tbody>
        </table>
      </div>
      {position === input.length && <p className="feedback" role="status">{trace.accepted ? 'Accepted: the input ends in 01 and the machine finishes in q2.' : 'Rejected: the machine finishes outside accepting state q2.'}</p>}
    </>}
    <details><summary>Transition function and reasoning</summary>
      <p>δ(q0,0)=q1; δ(q0,1)=q0. δ(q1,0)=q1; δ(q1,1)=q2. δ(q2,0)=q1; δ(q2,1)=q0. The accepting state q2 represents that the most recent two input symbols are 01. The empty string is rejected.</p>
      <p>Challenge: draw a DFA for strings containing 101 as a substring, then test it against strings with overlapping prefixes.</p>
    </details>
  </section>;
}

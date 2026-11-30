import React, { useMemo, useState } from 'react';

const gates = {
  AND: (a, b) => a && b,
  OR: (a, b) => a || b,
  XOR: (a, b) => a !== b,
  NAND: (a, b) => !(a && b),
  NOR: (a, b) => !(a || b),
  XNOR: (a, b) => a === b
};

export default function BooleanLogicLab() {
  const [gate, setGate] = useState('AND');
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const truthTable = useMemo(() => [false, true].flatMap(left => [false, true].map(right => ({
    a: left, b: right, out: gates[gate](left, right)
  }))), [gate]);
  const output = gates[gate](a, b);

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE DIGITAL LOGIC</div>
    <h3>Boolean gate simulator</h3>
    <p className="muted">Select a two-input gate, toggle its inputs and compare the live output with the complete truth table.</p>
    <label>Logic gate
      <select value={gate} onChange={event => setGate(event.target.value)}>
        {Object.keys(gates).map(name => <option key={name} value={name}>{name}</option>)}
      </select>
    </label>
    <div className="logic-controls">
      <label className="logic-input">Input A <button type="button" className={a ? 'primary' : 'secondary'} onClick={() => setA(value => !value)} aria-pressed={a}>{a ? '1 · HIGH' : '0 · LOW'}</button></label>
      <label className="logic-input">Input B <button type="button" className={b ? 'primary' : 'secondary'} onClick={() => setB(value => !value)} aria-pressed={b}>{b ? '1 · HIGH' : '0 · LOW'}</button></label>
      <div className="logic-output"><span>Output</span><b aria-live="polite">{output ? '1 · HIGH' : '0 · LOW'}</b></div>
    </div>
    <div className="logic-gate-visual" role="img" aria-label={gate + ' gate circuit: inputs A and B produce output ' + Number(output)}>
      <span>A = {Number(a)}</span><span>B = {Number(b)}</span><strong>{gate}</strong><span>Y = {Number(output)}</span>
    </div>
    <h4>Truth table</h4>
    <table className="logic-table"><thead><tr><th>A</th><th>B</th><th>{gate} output</th></tr></thead><tbody>
      {truthTable.map((row, index) => <tr key={index} className={row.a === a && row.b === b ? 'active-row' : ''}><td>{Number(row.a)}</td><td>{Number(row.b)}</td><td>{Number(row.out)}</td></tr>)}
    </tbody></table>
    <p className="muted">Try to predict all four outputs before changing the inputs. Then explain why the selected gate produces each row.</p>
  </section>;
}

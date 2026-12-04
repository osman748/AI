import React, { useMemo, useState } from 'react';

export default function RegisterLab() {
  const [value, setValue] = useState('44');
  const [bit, setBit] = useState('2');
  const [operation, setOperation] = useState('toggle');
  const number = Number(value);
  const index = Number(bit);
  const valid = Number.isInteger(number) && number >= 0 && number <= 255 && Number.isInteger(index) && index >= 0 && index <= 7;
  const result = useMemo(() => {
    if (!valid) return null;
    const mask = 1 << index;
    let next = number;
    if (operation === 'set') next = number | mask;
    if (operation === 'clear') next = number & (~mask & 0xff);
    if (operation === 'toggle') next = number ^ mask;
    return { mask, next, tested: Boolean(number & mask), before: number.toString(2).padStart(8, '0'), after: next.toString(2).padStart(8, '0') };
  }, [number, index, operation, valid]);

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE EMBEDDED SYSTEMS STUDIO</div>
    <h3>8-bit register and bit-mask simulator</h3>
    <p className="muted">Practice the bitwise operations commonly used with GPIO and memory-mapped device registers. The simulator changes a local number only; it does not access physical hardware.</p>
    <div className="ml-controls">
      <label>Initial register value (decimal, 0–255)
        <input type="number" min="0" max="255" step="1" value={value} onChange={event => setValue(event.target.value)} />
      </label>
      <label>Bit index (0 = least significant bit)
        <input type="number" min="0" max="7" step="1" value={bit} onChange={event => setBit(event.target.value)} />
      </label>
      <label>Operation
        <select value={operation} onChange={event => setOperation(event.target.value)}>
          <option value="set">Set bit (OR)</option>
          <option value="clear">Clear bit (AND NOT)</option>
          <option value="toggle">Toggle bit (XOR)</option>
          <option value="test">Test bit (AND)</option>
        </select>
      </label>
    </div>
    {!valid && <p className="api-error" role="alert">Use a register value from 0–255 and a bit index from 0–7.</p>}
    {result && <>
      <div className="logic-input">
        <div className="saved-note"><b>Before</b><p><code>{result.before}</code></p><small>Decimal {number} · Hex 0x{number.toString(16).toUpperCase().padStart(2, '0')}</small></div>
        <div className="saved-note"><b>Bit mask</b><p><code>{result.mask.toString(2).padStart(8, '0')}</code></p><small>Decimal {result.mask} · Hex 0x{result.mask.toString(16).toUpperCase().padStart(2, '0')}</small></div>
        <div className="saved-note"><b>After</b><p><code>{result.after}</code></p><small>Decimal {result.next} · Hex 0x{result.next.toString(16).toUpperCase().padStart(2, '0')}</small></div>
      </div>
      <p className="feedback" role="status">{operation === 'test' ? 'Bit ' + index + ' is ' + (result.tested ? 'HIGH (1).' : 'LOW (0).') : 'The resulting register value is ' + result.next + '.'}</p>
      <div className="lesson-table-wrap">
        <table className="lesson-table"><thead><tr>{Array.from({ length: 8 }, (_, i) => <th key={i}>Bit {7 - i}</th>)}</tr></thead>
          <tbody><tr>{result.after.split('').map((digit, i) => <td key={i}><b>{digit}</b></td>)}</tr></tbody>
        </table>
      </div>
    </>}
    <details><summary>Embedded-systems cautions</summary>
      <p>Bit masks are often used to set, clear, toggle and test fields in device registers. Real hardware registers can have reserved bits, write-one-to-clear flags, read side effects, access-width requirements and concurrency constraints. Read the device reference manual and use the platform's documented volatile or register-access abstraction; do not copy a generic read-modify-write sequence into hardware code without checking the register semantics.</p>
    </details>
  </section>;
}

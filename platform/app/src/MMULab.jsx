import React, { useMemo, useState } from 'react';

const PAGE_SIZE = 256;
const INITIAL_FRAMES = [5, 2, null, 7, 1, 8, null, 3, null, null, 4, null, null, 6, null, 9];

export default function MMULab() {
  const [address, setAddress] = useState('512');
  const [pageTable, setPageTable] = useState(INITIAL_FRAMES);
  const [tlb, setTlb] = useState({});
  const [translation, setTranslation] = useState(null);
  const [freeFrames, setFreeFrames] = useState([10, 11, 12, 13]);

  const numericAddress = Number(address);
  const valid = Number.isInteger(numericAddress) && numericAddress >= 0 && numericAddress < 4096;
  const vpn = valid ? Math.floor(numericAddress / PAGE_SIZE) : null;
  const offset = valid ? numericAddress % PAGE_SIZE : null;
  const tableRows = useMemo(() => pageTable.map((frame, page) => ({ page, frame, present: frame !== null })), [pageTable]);

  const translate = () => {
    if (!valid) return;
    const hit = Object.prototype.hasOwnProperty.call(tlb, vpn);
    const frame = hit ? tlb[vpn] : pageTable[vpn];
    if (frame === null || frame === undefined) {
      setTranslation({ vpn, offset, tlb: hit ? 'hit' : 'miss', fault: true, frame: null, physical: null });
      return;
    }
    if (!hit) setTlb(current => ({ ...current, [vpn]: frame }));
    setTranslation({ vpn, offset, tlb: hit ? 'hit' : 'miss', fault: false, frame, physical: frame * PAGE_SIZE + offset });
  };

  const resolveFault = () => {
    if (!translation?.fault || !freeFrames.length) return;
    const frame = freeFrames[0];
    const next = pageTable.slice();
    next[translation.vpn] = frame;
    setPageTable(next);
    setFreeFrames(freeFrames.slice(1));
    setTlb({});
    setTranslation({ ...translation, fault: false, frame, physical: frame * PAGE_SIZE + translation.offset, resolved: true, tlb: 'miss' });
  };

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE COMPUTER ARCHITECTURE STUDIO</div>
    <h3>Virtual-memory address translation lab</h3>
    <p className="muted">Translate a 12-bit virtual address through a page table and a small translation lookaside buffer (TLB). The simulated page size is 256 bytes. This model illustrates address translation; it is not a real operating-system memory manager.</p>
    <label>Virtual address (decimal, 0–4095)
      <input type="number" min="0" max="4095" step="1" value={address} onChange={event => { setAddress(event.target.value); setTranslation(null); }} />
    </label>
    {!valid && <p className="api-error" role="alert">Enter a whole-number virtual address from 0 through 4095.</p>}
    {valid && <>
      <div className="algorithm-metrics">
        <span>Virtual page number <b>{vpn}</b></span>
        <span>Page offset <b>{offset}</b></span>
        <span>Page size <b>{PAGE_SIZE} bytes</b></span>
      </div>
      <div className="lab-actions">
        <button className="primary" onClick={translate}>Translate address</button>
        <button className="secondary" onClick={() => { setPageTable(INITIAL_FRAMES); setTlb({}); setFreeFrames([10, 11, 12, 13]); setTranslation(null); setAddress('512'); }}>Reset memory</button>
      </div>
      {translation && <div className="saved-note">
        <b>{translation.fault ? 'Page fault' : 'Translation complete'}</b>
        <p>TLB lookup: {translation.tlb.toUpperCase()}.</p>
        {translation.fault ? <p>Virtual page {translation.vpn} is not present in physical memory. The CPU cannot form a physical address until the operating system handles the page fault.</p> : <>
          <p>Virtual page {translation.vpn} maps to physical frame {translation.frame}; offset {translation.offset} is unchanged.</p>
          <p><b>Physical address:</b> {translation.physical} (frame × 256 + offset)</p>
          {translation.resolved && <p>The page fault handler allocated a free frame and updated the page table. The TLB was invalidated before the new mapping was used.</p>}
        </>}
        {translation.fault && <button className="primary" onClick={resolveFault} disabled={!freeFrames.length}>Handle page fault and allocate frame</button>}
        {translation.fault && !freeFrames.length && <p className="api-error">No free physical frames remain in this small model.</p>}
      </div>}
      <h4>Page table</h4>
      <div className="lesson-table-wrap">
        <table className="lesson-table">
          <thead><tr><th>Virtual page</th><th>Physical frame</th><th>Present?</th></tr></thead>
          <tbody>{tableRows.map(row => <tr key={row.page}><td>{row.page}</td><td>{row.present ? row.frame : '—'}</td><td>{row.present ? 'Yes' : 'No'}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="muted">Free frames remaining: {freeFrames.join(', ') || 'none'}. TLB entries cached: {Object.keys(tlb).length}.</p>
    </>}
    <details><summary>Work it out by hand</summary>
      <p>For a 256-byte page, divide the virtual address by 256. The quotient is the virtual page number and the remainder is the offset. If the page table maps that page to frame F, the physical address is F × 256 + offset. A page fault means the mapping is not currently resident; a real OS may load it from storage, allocate a zero-filled page or terminate the process, depending on the mapping and fault.</p>
    </details>
  </section>;
}

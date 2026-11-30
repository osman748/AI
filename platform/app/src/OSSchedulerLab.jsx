import React, { useMemo, useState } from 'react';

function parseProcesses(raw) {
  const lines = raw.split(/\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length || lines.length > 8) return null;
  const items = lines.map(line => {
    const fields = line.split(',').map(value => value.trim());
    if (fields.length !== 3 || fields.some(value => value === '')) return null;
    const [id, arrivalText, burstText] = fields;
    const arrival = Number(arrivalText);
    const burst = Number(burstText);
    if (!/^[A-Za-z][A-Za-z0-9_-]{0,7}$/.test(id || '') || !Number.isInteger(arrival) || arrival < 0 || !Number.isInteger(burst) || burst < 1 || burst > 100) return null;
    return { id, arrival, burst };
  });
  if (items.some(item => !item) || new Set(items.map(item => item.id)).size !== items.length) return null;
  return items;
}

function scheduleProcesses(processes, algorithm, quantum) {
  const remaining = new Map(processes.map(process => [process.id, process.burst]));
  const completion = {};
  const segments = [];
  let time = 0;
  const add = (id, duration) => {
    if (duration <= 0) return;
    segments.push({ id, start: time, end: time + duration });
    time += duration;
  };
  if (algorithm === 'FCFS') {
    for (const process of [...processes].sort((a, b) => a.arrival - b.arrival || processes.indexOf(a) - processes.indexOf(b))) {
      if (time < process.arrival) add('Idle', process.arrival - time);
      add(process.id, process.burst);
      completion[process.id] = time;
    }
  } else if (algorithm === 'SJF') {
    const pending = [...processes];
    while (pending.length) {
      const ready = pending.filter(process => process.arrival <= time).sort((a, b) => a.burst - b.burst || a.arrival - b.arrival || processes.indexOf(a) - processes.indexOf(b));
      if (!ready.length) {
        const next = Math.min(...pending.map(process => process.arrival));
        add('Idle', next - time);
        continue;
      }
      const process = ready[0];
      add(process.id, process.burst);
      completion[process.id] = time;
      pending.splice(pending.indexOf(process), 1);
    }
  } else {
    const pending = [...processes].sort((a, b) => a.arrival - b.arrival || processes.indexOf(a) - processes.indexOf(b));
    const queue = [];
    while (pending.length || queue.length) {
      while (pending.length && pending[0].arrival <= time) queue.push(pending.shift());
      if (!queue.length) {
        const next = pending[0].arrival;
        add('Idle', next - time);
        continue;
      }
      const process = queue.shift();
      const duration = Math.min(quantum, remaining.get(process.id));
      add(process.id, duration);
      remaining.set(process.id, remaining.get(process.id) - duration);
      while (pending.length && pending[0].arrival <= time) queue.push(pending.shift());
      if (remaining.get(process.id) > 0) queue.push(process);
      else completion[process.id] = time;
    }
  }
  const metrics = processes.map(process => {
    const turnaround = completion[process.id] - process.arrival;
    return { ...process, completion: completion[process.id], turnaround, waiting: turnaround - process.burst };
  });
  return { segments, metrics, totalTime: time, averageWaiting: metrics.reduce((sum, item) => sum + item.waiting, 0) / metrics.length };
}

export default function OSSchedulerLab() {
  const [raw, setRaw] = useState('P1,0,5\nP2,1,3\nP3,2,2');
  const [algorithm, setAlgorithm] = useState('FCFS');
  const [quantum, setQuantum] = useState('2');
  const processes = useMemo(() => parseProcesses(raw), [raw]);
  const q = Number(quantum);
  const validQuantum = Number.isInteger(q) && q >= 1 && q <= 10;
  const result = useMemo(() => processes && (algorithm !== 'RR' || validQuantum) ? scheduleProcesses(processes, algorithm, q) : null, [processes, algorithm, q, validQuantum]);
  const colors = ['#dceafe', '#dcfce7', '#fef3c7', '#fce7f3', '#ede9fe', '#cffafe', '#ffedd5', '#e5e7eb'];

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE OPERATING SYSTEMS</div>
    <h3>CPU scheduling simulator</h3>
    <p className="muted">Compare scheduling policies using arrival time and CPU burst. The simulator calculates completion, turnaround and waiting times from the generated Gantt schedule.</p>
    <label>Processes (one per line: ID, arrival time, CPU burst)
      <textarea rows={4} value={raw} onChange={event => setRaw(event.target.value)} />
    </label>
    <label>Scheduling policy
      <select value={algorithm} onChange={event => setAlgorithm(event.target.value)}>
        <option value="FCFS">First Come, First Served (FCFS)</option>
        <option value="SJF">Shortest Job First (non-preemptive)</option>
        <option value="RR">Round Robin</option>
      </select>
    </label>
    {algorithm === 'RR' && <label>Time quantum (1–10)
      <input type="number" min="1" max="10" value={quantum} onChange={event => setQuantum(event.target.value)} />
    </label>}
    {!processes && <p className="api-error">Enter 1–8 unique processes. Each line must contain a short ID, non-negative integer arrival time and CPU burst from 1 to 100.</p>}
    {algorithm === 'RR' && !validQuantum && <p className="api-error">Time quantum must be a whole number from 1 to 10.</p>}
    {result && <>
      <h4>Gantt timeline</h4>
      <div className="os-gantt" role="img" aria-label={'CPU schedule: ' + result.segments.map(segment => segment.id + ' from ' + segment.start + ' to ' + segment.end).join('; ')}>
        {result.segments.map((segment, index) => <div key={index} className="os-gantt-segment" style={{ width: (segment.end - segment.start) / result.totalTime * 100 + '%', background: segment.id === 'Idle' ? '#e5e7eb' : colors[processes.findIndex(process => process.id === segment.id) % colors.length] }}><b>{segment.id}</b><small>{segment.start}–{segment.end}</small></div>)}
      </div>
      <div className="algorithm-metrics"><span>Total elapsed time: {result.totalTime}</span><span>Average waiting: {result.averageWaiting.toFixed(2)}</span></div>
      <table className="logic-table"><thead><tr><th>Process</th><th>Arrival</th><th>Burst</th><th>Completion</th><th>Turnaround</th><th>Waiting</th></tr></thead><tbody>
        {result.metrics.map(item => <tr key={item.id}><th>{item.id}</th><td>{item.arrival}</td><td>{item.burst}</td><td>{item.completion}</td><td>{item.turnaround}</td><td>{item.waiting}</td></tr>)}
      </tbody></table>
    </>}
    <p className="muted">Try the same workload under all three policies. Explain why a short job may wait longer under FCFS and how Round Robin trades response time against context-switch overhead.</p>
  </section>;
}

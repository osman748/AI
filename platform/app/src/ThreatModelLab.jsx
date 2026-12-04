import React, { useState } from 'react';

const THREATS = {
  Spoofing: 'Verify identity with strong authentication, short-lived sessions and server-side authorization checks.',
  Tampering: 'Validate inputs, enforce integrity constraints, use parameterized queries and protect data in transit and at rest.',
  Repudiation: 'Create tamper-evident audit records with actor, action, time and outcome; restrict log modification.',
  'Information disclosure': 'Apply least-privilege access, data minimization, encryption and careful error/log redaction.',
  'Denial of service': 'Use rate limits, quotas, bounded work, timeouts, back-pressure and tested recovery procedures.',
  'Elevation of privilege': 'Enforce authorization at every server boundary, separate roles and test privilege transitions.'
};

export default function ThreatModelLab() {
  const [asset, setAsset] = useState('Learner submissions and grades');
  const [component, setComponent] = useState('Authenticated API and database');
  const [threat, setThreat] = useState('Information disclosure');
  const [likelihood, setLikelihood] = useState('3');
  const [impact, setImpact] = useState('4');
  const [mitigation, setMitigation] = useState(THREATS['Information disclosure']);
  const [register, setRegister] = useState([]);
  const score = Number(likelihood) * Number(impact);
  const level = score >= 20 ? 'Critical' : score >= 12 ? 'High' : score >= 6 ? 'Moderate' : 'Low';

  const add = () => {
    if (!asset.trim() || !component.trim() || !mitigation.trim()) return;
    setRegister(items => [...items, { id: items.length + 1, asset, component, threat, likelihood: Number(likelihood), impact: Number(impact), score, level, mitigation }]);
  };

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE SECURITY ENGINEERING STUDIO</div>
    <h3>STRIDE threat-modelling workspace</h3>
    <p className="muted">Create a defensive threat record for a system component. This is a design-review exercise; it does not scan, exploit or access any live system.</p>
    <label>Asset or security property
      <input value={asset} onChange={event => setAsset(event.target.value)} maxLength={120} />
    </label>
    <label>Component or trust boundary
      <input value={component} onChange={event => setComponent(event.target.value)} maxLength={120} />
    </label>
    <div className="ml-controls">
      <label>STRIDE threat category
        <select value={threat} onChange={event => { setThreat(event.target.value); setMitigation(THREATS[event.target.value]); }}>
          {Object.keys(THREATS).map(item => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label>Likelihood (1–5)
        <select value={likelihood} onChange={event => setLikelihood(event.target.value)}>
          {[1, 2, 3, 4, 5].map(value => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>
      <label>Impact (1–5)
        <select value={impact} onChange={event => setImpact(event.target.value)}>
          {[1, 2, 3, 4, 5].map(value => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>
    </div>
    <label>Mitigation and verification evidence
      <textarea rows={3} value={mitigation} onChange={event => setMitigation(event.target.value)} maxLength={2000} />
    </label>
    <div className="algorithm-metrics">
      <span>Risk score <b>{score} / 25</b></span>
      <span>Priority <b>{level}</b></span>
    </div>
    <button className="primary" onClick={add} disabled={!asset.trim() || !component.trim() || !mitigation.trim()}>Add to threat register</button>
    <h4>Threat register ({register.length})</h4>
    {register.length ? <div className="lesson-table-wrap">
      <table className="lesson-table">
        <thead><tr><th>Asset / component</th><th>Threat</th><th>Risk</th><th>Mitigation</th></tr></thead>
        <tbody>{register.map(item => <tr key={item.id}><td>{item.asset}<small>{item.component}</small></td><td>{item.threat}</td><td>{item.score}/25 · {item.level}</td><td>{item.mitigation}</td></tr>)}</tbody>
      </table>
    </div> : <p className="muted">No threat records added yet. Model a threat, justify its risk rating and add a verifiable mitigation.</p>}
    <details><summary>STRIDE categories and risk limits</summary>
      <p>STRIDE groups threats as Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege. A likelihood × impact score is a prioritization aid, not a calibrated probability or a substitute for a documented risk methodology.</p>
      <p>For each mitigation, define a test or review artifact that demonstrates the control works. Record residual risk and the person responsible for accepting it.</p>
    </details>
  </section>;
}

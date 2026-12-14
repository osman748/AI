import React, { useEffect, useState } from 'react';

export default function AdmissionAppeals({ apiBase }) {
  const [appeals, setAppeals] = useState([]);
  const [notes, setNotes] = useState({});
  const [outcomes, setOutcomes] = useState({});
  const [filter, setFilter] = useState('PENDING');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('nova_token');
  const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

  const load = async () => {
    setBusy(true);
    setError('');
    try {
      const response = await fetch(apiBase + '/api/admin/admission-appeals?status=' + filter + '&limit=100', { headers });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Admissions appeals could not be loaded.');
      setAppeals(data.appeals || []);
      setNotes(previous => {
        const next = { ...previous };
        (data.appeals || []).forEach(item => { if (next[item.id] === undefined) next[item.id] = item.decisionNote || ''; });
        return next;
      });
      setOutcomes(previous => {
        const next = { ...previous };
        (data.appeals || []).forEach(item => { if (next[item.id] === undefined) next[item.id] = 'UPHELD'; });
        return next;
      });
    } catch (reason) {
      setError(reason.message || 'Admissions appeals are unavailable.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => { load(); }, [apiBase, filter]);

  const decide = async appeal => {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(apiBase + '/api/admin/admission-appeals/' + appeal.id, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status: outcomes[appeal.id], decisionNote: notes[appeal.id] || '' })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Appeal decision could not be saved.');
      setMessage(data.reopened ? 'Appeal upheld; the application has been reopened for a fresh review.' : 'Appeal decision recorded; the original decision remains in place.');
      await load();
    } catch (reason) {
      setError(reason.message || 'Appeal decision could not be saved.');
      setBusy(false);
    }
  };

  return <section className="panel admission-appeals" style={{ marginTop: 18 }}>
    <div className="panel-title">Admissions appeals <span>{appeals.length} shown</span></div>
    <div className="search-row">
      <select value={filter} onChange={event => setFilter(event.target.value)} aria-label="Filter appeals">
        <option value="PENDING">Pending</option><option value="UPHELD">Upheld</option><option value="OVERTURNED">Overturned</option>
      </select>
      <button className="secondary" type="button" onClick={load} disabled={busy}>Refresh appeals</button>
    </div>
    {error && <p className="api-error" role="alert">{error}</p>}
    {message && <p className="feedback" role="status">{message}</p>}
    {appeals.map(appeal => <article className="admin-course" key={appeal.id}>
      <b>{appeal.applicant.name} · {appeal.application.discipline} · {appeal.status}</b>
      <span>{appeal.applicant.email} · Submitted {new Date(appeal.submittedAt).toLocaleString()}</span>
      <p><strong>Appeal grounds:</strong> {appeal.grounds}</p>
      <p className="muted">Original application status: {appeal.application.status}. Original reviewer: {appeal.application.reviewer?.name || 'Not recorded'}.</p>
      {appeal.status === 'PENDING' && <>
        <label>Appeal outcome<select value={outcomes[appeal.id] || 'UPHELD'} onChange={event => setOutcomes(previous => ({ ...previous, [appeal.id]: event.target.value }))} disabled={busy}>
          <option value="UPHELD">Uphold original decision</option><option value="OVERTURNED">Overturn and reopen application</option>
        </select></label>
        <label>Reasoned decision note (50–2,000 characters)<textarea rows={4} minLength={50} maxLength={2000} value={notes[appeal.id] || ''} onChange={event => setNotes(previous => ({ ...previous, [appeal.id]: event.target.value }))} disabled={busy}/></label>
        <button className="primary" type="button" onClick={() => decide(appeal)} disabled={busy || (notes[appeal.id] || '').trim().length < 50}>Record appeal decision</button>
      </>}
      {appeal.decisionNote && <p><strong>Decision:</strong> {appeal.decisionNote}</p>}
    </article>)}
    {!appeals.length && !busy && <p className="muted">No appeals match this status.</p>}
  </section>;
}

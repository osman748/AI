import React, { useEffect, useState } from 'react';

const statuses = ['OPEN', 'IN_PROGRESS', 'WAITING_FOR_LEARNER', 'RESOLVED', 'CLOSED'];
const priorities = ['LOW', 'NORMAL', 'HIGH', 'URGENT'];

export default function AdminSupportQueue({ apiBase }) {
  const [tickets, setTickets] = useState([]);
  const [staff, setStaff] = useState([]);
  const [status, setStatus] = useState('OPEN');
  const [query, setQuery] = useState('');
  const [drafts, setDrafts] = useState({});
  const [internal, setInternal] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const token = localStorage.getItem('nova_token');
  const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

  const load = async () => {
    setBusy(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (status !== 'ALL') params.set('status', status);
      if (query.trim()) params.set('q', query.trim());
      const [queueResponse, usersResponse] = await Promise.all([
        fetch(apiBase + '/api/admin/support/tickets?' + params.toString(), { headers }),
        fetch(apiBase + '/api/admin/users?limit=100', { headers })
      ]);
      const [queueData, usersData] = await Promise.all([queueResponse.json(), usersResponse.json()]);
      if (!queueResponse.ok) throw new Error(queueData.error || 'Could not load support queue.');
      if (!usersResponse.ok) throw new Error(usersData.error || 'Could not load staff directory.');
      setTickets(queueData.tickets || []);
      setStaff((usersData.users || []).filter(user => user.role === 'ADMIN' || user.role === 'INSTRUCTOR'));
    } catch (reason) {
      setError(reason.message || 'Support queue is unavailable.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => { load(); }, [apiBase]);

  const update = async (ticket, patch) => {
    setBusy(true);
    setError('');
    try {
      const response = await fetch(apiBase + '/api/admin/support/tickets/' + ticket.id, {
        method: 'PATCH', headers, body: JSON.stringify(patch)
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Could not update support ticket.');
      await load();
    } catch (reason) {
      setError(reason.message || 'Could not update support ticket.');
      setBusy(false);
    }
  };

  const reply = async ticket => {
    const message = (drafts[ticket.id] || '').trim();
    if (message.length < 10) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch(apiBase + '/api/support/tickets/' + ticket.id + '/messages', {
        method: 'POST', headers, body: JSON.stringify({ message, isInternal: Boolean(internal[ticket.id]) })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Could not send support response.');
      setDrafts(previous => ({ ...previous, [ticket.id]: '' }));
      await load();
    } catch (reason) {
      setError(reason.message || 'Could not send support response.');
      setBusy(false);
    }
  };

  return <section className="panel admin-support-queue" style={{ marginTop: 18 }}>
    <div className="panel-title">Student support queue <span>{tickets.length} shown · 100 max</span></div>
    <p className="muted">Private support records. Internal notes are visible only to administrators; learners and assigned instructors see public replies only.</p>
    <div className="search-row">
      <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search ticket subject, learner name or email"/>
      <select value={status} onChange={event => setStatus(event.target.value)} aria-label="Filter support ticket status">
        <option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="WAITING_FOR_LEARNER">Waiting for learner</option><option value="RESOLVED">Resolved</option><option value="CLOSED">Closed</option><option value="ALL">All statuses</option>
      </select>
      <button className="secondary" type="button" onClick={load} disabled={busy}>Search / refresh</button>
    </div>
    {error && <p className="api-error" role="alert">{error}</p>}
    {tickets.map(ticket => <article className="support-ticket" key={ticket.id}>
      <div className="panel-title"><strong>{ticket.subject}</strong><span>{ticket.status} · {ticket.priority}</span></div>
      <p className="muted">{ticket.user.name} · {ticket.user.email} · {ticket.category.replaceAll('_', ' ')} · Opened {new Date(ticket.createdAt).toLocaleString()}</p>
      <div className="support-admin-controls">
        <label>Status<select value={ticket.status} onChange={event => update(ticket, { status: event.target.value })} disabled={busy}>{statuses.map(value => <option key={value}>{value}</option>)}</select></label>
        <label>Priority<select value={ticket.priority} onChange={event => update(ticket, { priority: event.target.value })} disabled={busy}>{priorities.map(value => <option key={value}>{value}</option>)}</select></label>
        <label>Assigned staff<select value={ticket.assignedToId || ''} onChange={event => update(ticket, { assignedToId: event.target.value || null })} disabled={busy}><option value="">Unassigned</option>{staff.map(user => <option key={user.id} value={user.id}>{user.name} · {user.role}</option>)}</select></label>
      </div>
      {ticket.messages.map(message => <div className={'support-message ' + (message.isInternal ? 'internal' : '')} key={message.id}>
        <b>{message.author.name} · {message.author.role}{message.isInternal ? ' · INTERNAL NOTE' : ''}</b>
        <p>{message.body}</p><small>{new Date(message.createdAt).toLocaleString()}</small>
      </div>)}
      {ticket.status !== 'CLOSED' && <div className="support-reply">
        <label>Staff response / note<textarea rows={3} value={drafts[ticket.id] || ''} onChange={event => setDrafts(previous => ({ ...previous, [ticket.id]: event.target.value }))} placeholder="Write a learner-visible response or internal triage note…"/></label>
        <label className="checkbox-label"><input type="checkbox" checked={Boolean(internal[ticket.id])} onChange={event => setInternal(previous => ({ ...previous, [ticket.id]: event.target.checked }))}/> Private internal note (not visible to learner or assigned instructor)</label>
        <button className="secondary" type="button" disabled={busy || (drafts[ticket.id] || '').trim().length < 10} onClick={() => reply(ticket)}>Send response</button>
      </div>}
    </article>)}
    {!tickets.length && <p className="muted">{busy ? 'Loading support queue…' : 'No tickets match this filter.'}</p>}
  </section>;
}

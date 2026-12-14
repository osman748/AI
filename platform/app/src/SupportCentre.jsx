import React, { useEffect, useState } from 'react';

export default function SupportCentre({ apiBase, account }) {
  const [tickets, setTickets] = useState([]);
  const [assigned, setAssigned] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const token = localStorage.getItem('nova_token');
  const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };

  const load = async () => {
    setBusy(true);
    setError('');
    try {
      const ownResponse = await fetch(apiBase + '/api/support/tickets', { headers });
      const ownData = await ownResponse.json();
      if (!ownResponse.ok) throw new Error(ownData.error || 'Could not load your support tickets.');
      setTickets(ownData.tickets || []);
      if (account?.role === 'INSTRUCTOR') {
        const assignedResponse = await fetch(apiBase + '/api/instructor/support/tickets', { headers });
        const assignedData = await assignedResponse.json();
        if (!assignedResponse.ok) throw new Error(assignedData.error || 'Could not load assigned support tickets.');
        setAssigned(assignedData.tickets || []);
      }
    } catch (reason) {
      setError(reason.message || 'Support tickets are unavailable.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => { load(); }, [apiBase, account?.id]);

  const reply = async ticketId => {
    const message = (drafts[ticketId] || '').trim();
    if (message.length < 10) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch(apiBase + '/api/support/tickets/' + ticketId + '/messages', {
        method: 'POST', headers, body: JSON.stringify({ message })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Could not send your reply.');
      setDrafts(previous => ({ ...previous, [ticketId]: '' }));
      await load();
    } catch (reason) {
      setError(reason.message || 'Could not send your reply.');
      setBusy(false);
    }
  };

  const renderTicket = (ticket, staffView = false) => <article className="support-ticket" key={ticket.id}>
    <div className="panel-title"><strong>{ticket.subject}</strong><span>{ticket.status} · {ticket.priority}</span></div>
    <p className="muted">{ticket.category.replaceAll('_', ' ')} · {staffView ? ticket.user?.name + ' · ' + ticket.user?.email : 'Opened ' + new Date(ticket.createdAt).toLocaleString()}</p>
    {ticket.messages.map(message => <div className="support-message" key={message.id}>
      <b>{message.author?.name || 'Nova support'} {message.author?.role === 'ADMIN' || message.author?.role === 'INSTRUCTOR' ? '· Staff' : '· Learner'}</b>
      <p>{message.body}</p><small>{new Date(message.createdAt).toLocaleString()}</small>
    </div>)}
    {ticket.status !== 'CLOSED' && <div className="support-reply">
      <label>Reply<textarea rows={3} value={drafts[ticket.id] || ''} onChange={event => setDrafts(previous => ({ ...previous, [ticket.id]: event.target.value }))} placeholder="Add information or respond to the support team…"/></label>
      <button className="secondary" type="button" disabled={busy || (drafts[ticket.id] || '').trim().length < 10} onClick={() => reply(ticket.id)}>Send reply</button>
    </div>}
  </article>;

  return <div className="support-centre">
    <header className="page-intro"><div className="eyebrow">NOVA STUDENT SERVICES</div><h1>Support and advising</h1><p>Track your requests, exchange messages with Nova staff and see the status of each case. Your requests remain available here even when email forwarding is not configured.</p></header>
    <section className="panel" style={{ marginBottom: 18 }}>
      <div className="panel-title">Support service standards</div>
      <p>Nova staff should acknowledge ordinary requests within two working days and provide a meaningful update within five working days. These are target service levels, not a guarantee while staffing is being established.</p>
      <p className="api-footnote">For immediate danger or urgent safeguarding emergencies, contact local emergency services or a trusted local support organisation. Nova's ticket system is not an emergency service.</p>
      <p className="muted">Academic advice, tutoring, technical support, accessibility requests, complaints and safeguarding concerns are accepted. Do not include passwords or payment card details.</p>
    </section>
    {error && <p className="api-error" role="alert">{error}</p>}
    {account?.role === 'INSTRUCTOR' && <section className="panel" style={{ marginBottom: 18 }}>
      <div className="panel-title">Tickets assigned to you <span>{assigned.length}</span></div>
      {assigned.length ? assigned.map(ticket => renderTicket(ticket, true)) : <p className="muted">No support tickets are assigned to you.</p>}
    </section>}
    <section className="panel">
      <div className="panel-title">My support requests <span>{tickets.length}</span></div>
      {tickets.length ? tickets.map(ticket => renderTicket(ticket)) : <p className="muted">{busy ? 'Loading support requests…' : 'You have not submitted a support request yet. Use the Help control to create one.'}</p>}
      <button className="secondary" type="button" onClick={load} disabled={busy}>Refresh requests</button>
    </section>
  </div>;
}

import React, { useState } from 'react';

export default function HelpButton({ apiBase, account }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState('OTHER');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const submit = async event => {
    event.preventDefault();
    if (!account) { setStatus('Please sign in to send a support request.'); return; }
    setBusy(true); setStatus('');
    try {
      const response = await fetch(apiBase + '/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + localStorage.getItem('nova_token') },
        body: JSON.stringify({ category, subject, message })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Nova could not receive your message.');
      setStatus(data.message + ' Reference: ' + data.ticket.id);
      setSubject(''); setMessage('');
    } catch (error) { setStatus(error.message || 'Could not send your support request.'); }
    finally { setBusy(false); }
  };
  return <div className="nova-help">
    <button className="nova-help-launcher" type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>Help</button>
    {open && <section className="nova-help-panel" role="dialog" aria-modal="false" aria-labelledby="nova-help-title">
      <h2 id="nova-help-title">Contact Nova support</h2>
      <p className="muted">Your request is saved privately in Nova. Email forwarding is optional.</p><p className="api-footnote">For immediate danger or urgent safeguarding emergencies, contact local emergency services or a trusted local support organisation. This ticket system is not an emergency service.</p>
      {!account && <p className="api-error">Sign in to send a support request.</p>}
      <form onSubmit={submit}>
        <label>Concern category<select value={category} onChange={event => setCategory(event.target.value)}>
          <option value="ACCOUNT">Account and sign-in</option><option value="COURSE">Courses and lessons</option><option value="ASSIGNMENT">Assignments and grading</option><option value="UPLOAD">Document uploads</option><option value="ACCESSIBILITY">Accessibility</option><option value="ACADEMIC_ADVICE">Academic advising</option><option value="TUTORING">Tutoring</option><option value="TECHNICAL">Technical support</option><option value="COMPLAINT">Complaint</option><option value="SAFEGUARDING">Safeguarding concern</option><option value="OTHER">Other</option>
        </select></label>
        <label>Subject<input value={subject} onChange={event => setSubject(event.target.value)} minLength={4} maxLength={160} required placeholder="Briefly describe the issue"/></label>
        <label>Message<textarea value={message} onChange={event => setMessage(event.target.value)} minLength={10} maxLength={5000} required placeholder="Explain what happened and what you were trying to do…"/></label>
        {status && <p className="feedback" role="status">{status}</p>}
        <div className="nova-help-actions"><button type="button" className="secondary" onClick={() => setOpen(false)}>Close</button><button type="submit" className="primary" disabled={!account || busy || subject.trim().length<4 || message.trim().length<10}>{busy?'Sending…':'Send to Nova'}</button></div>
      </form>
    </section>}
  </div>;
}

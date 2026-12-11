import React, { useEffect, useState } from 'react';

export default function LessonEvidence({ lessonId, apiBase, refreshKey = '' }) {
  const [kind, setKind] = useState('PRACTICAL');
  const [content, setContent] = useState('');
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const token = localStorage.getItem('nova_token');

  const load = async () => {
    const response = await fetch(apiBase + '/api/me/evidence', { headers: { Authorization: 'Bearer ' + token } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not load saved evidence.');
    setItems((data.evidence || []).filter(item => item.lesson.id === lessonId));
  };

  useEffect(() => { load().catch(error => setMessage(error.message)); }, [lessonId, refreshKey]);

  const submit = async () => {
    if (content.trim().length < 20) { setMessage('Provide at least 20 characters of evidence.'); return; }
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(apiBase + '/api/lessons/' + lessonId + '/evidence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ kind, content })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Evidence submission failed.');
      setContent('');
      await load();
      setMessage('Evidence submitted for instructor review. Study completion is not automatically converted into mastery.');
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };

  return <section className="panel assignment-panel" style={{ marginBottom: 18 }}>
    <div className="eyebrow">DEMONSTRATE YOUR LEARNING</div>
    <h3>Submit lesson evidence</h3>
    <p className="muted">Submit a practical artifact, proof or reflection linked to this lesson. Your submission is saved to your account and can be reviewed by an instructor.</p>
    <label>Evidence type
      <select value={kind} onChange={event => setKind(event.target.value)}>
        <option value="PRACTICAL">Practical work / artifact</option>
        <option value="PROOF">Proof or worked solution</option>
        <option value="REFLECTION">Technical reflection</option>
      </select>
    </label>
    <textarea value={content} onChange={event => setContent(event.target.value)} maxLength={50000} placeholder="Describe what you built or solved, include relevant code/results, explain your reasoning and identify limitations…" />
    <button className="primary" onClick={submit} disabled={busy || content.trim().length < 20}>{busy ? 'Submitting…' : 'Submit for review'}</button>
    {message && <p className="feedback" role="status">{message}</p>}
    {items.map(item => <article className="saved-note" key={item.id}>
      <b>{item.kind} · {item.status}</b>
      <span>{new Date(item.submittedAt).toLocaleString()}</span>
      <p>{item.content}</p>
      {item.feedback && <p><b>Instructor feedback:</b> {item.feedback}</p>}
      {item.score !== null && item.score !== undefined && <p>Score: {item.score}/100</p>}
    </article>)}
  </section>;
}

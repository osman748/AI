import React, { useEffect, useState } from 'react';

export default function EvidenceReview({ apiBase }) {
  const [items, setItems] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('nova_token');

  const load = async () => {
    const response = await fetch(apiBase + '/api/instructor/evidence', { headers: { Authorization: 'Bearer ' + token } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not load evidence.');
    setItems(data.evidence || []);
  };

  useEffect(() => { load().catch(error => setMessage(error.message)); }, []);

  const review = async item => {
    const draft = drafts[item.id] || {};
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(apiBase + '/api/instructor/evidence/' + item.id + '/review', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({
          status: draft.status || 'ACCEPTED',
          feedback: draft.feedback || '',
          ...(draft.score !== undefined && draft.score !== '' ? { score: Number(draft.score) } : {})
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Review could not be saved.');
      await load();
      setMessage('Review saved.');
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };

  return <div>
    {items.length === 0 ? <p className="muted">No submitted lesson evidence yet.</p> : items.map(item => <article className="saved-note" key={item.id}>
      <b>{item.lesson.course.title} · {item.lesson.title}</b>
      <span>{item.user.name} ({item.user.email}) · {item.kind} · {item.status}</span>
      <p>{item.content}</p>
      <label>Review outcome
        <select value={(drafts[item.id] || {}).status || 'ACCEPTED'} onChange={event => setDrafts(previous => ({ ...previous, [item.id]: { ...previous[item.id], status: event.target.value } }))}>
          <option value="ACCEPTED">Accept evidence</option>
          <option value="RETURNED">Return for revision</option>
          <option value="REVIEWED">Reviewed — no decision</option>
        </select>
      </label>
      <label>Score (optional, 0–100)
        <input type="number" min="0" max="100" value={(drafts[item.id] || {}).score ?? ''} onChange={event => setDrafts(previous => ({ ...previous, [item.id]: { ...previous[item.id], score: event.target.value } }))} />
      </label>
      <textarea value={(drafts[item.id] || {}).feedback || ''} onChange={event => setDrafts(previous => ({ ...previous, [item.id]: { ...previous[item.id], feedback: event.target.value } }))} placeholder="Specific feedback: strengths, errors, next steps and criteria…" />
      <button className="secondary" disabled={busy} onClick={() => review(item)}>Save review</button>
    </article>)}
    {message && <p className="feedback" role="status">{message}</p>}
  </div>;
}

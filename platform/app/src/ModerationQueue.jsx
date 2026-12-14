import React, { useCallback, useEffect, useMemo, useState } from 'react';

export default function ModerationQueue({ apiBase }) {
  const token = localStorage.getItem("nova_token");
  const headers = useMemo(() => ({ Authorization: "Bearer " + token, "Content-Type": "application/json" }), [token]);
  const [submissions, setSubmissions] = useState([]);
  const [feedback, setFeedback] = useState({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(apiBase + "/api/instructor/moderation", { headers });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load independent moderation queue.");
      setSubmissions(data.submissions || []);
    } catch (error) {
      setMessage(error.message || "Could not load independent moderation queue.");
    } finally {
      setLoading(false);
    }
  }, [apiBase, headers]);

  useEffect(() => { load(); }, [load]);

  const downloadAttachment = async file => {
    try {
      const response = await fetch(apiBase + "/api/files/" + encodeURIComponent(file.id) + "/content", { headers });
      if (!response.ok) throw new Error("Could not download " + file.fileName + ".");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url; link.download = file.fileName; link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setMessage(error.message || "Attachment download failed.");
    }
  };

  const review = async (submission, decision) => {
    const note = (feedback[submission.id] || "").trim();
    if (note.length < 20) {
      setMessage("Provide at least 20 characters of independent moderation feedback before recording a decision.");
      return;
    }
    setBusyId(submission.id); setMessage("");
    try {
      const response = await fetch(apiBase + "/api/instructor/submissions/" + encodeURIComponent(submission.id) + "/moderation", {
        method: "PATCH", headers, body: JSON.stringify({ decision, feedback: note })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save moderation decision.");
      setMessage(decision === "APPROVE" ? "Independent moderation approved. The grade is now released to the learner." : "Assessment returned to the original grader for revision.");
      setFeedback(current => ({ ...current, [submission.id]: "" }));
      await load();
    } catch (error) {
      setMessage(error.message || "Could not save moderation decision.");
    } finally {
      setBusyId("");
    }
  };

  return <section className="panel moderation-panel" style={{ marginTop: 18 }}>
    <div className="panel-title">Independent lecturer moderation <span>{submissions.length} awaiting review</span></div>
    <p className="muted">Review grades awarded by another instructor assigned to the same programme. You cannot moderate your own marking. Approval releases the grade; returning an assessment sends it back to the original grader with your rationale.</p>
    {message && <div className="feedback" role="status">{message}</div>}
    {loading ? <p className="muted">Loading moderation queue…</p> : submissions.length ? submissions.map(submission => <article className="moderation-item" key={submission.id}>
      <div className="moderation-meta">
        <div><b>{submission.assignment.title}</b><span>{submission.assignment.course.title} · {submission.assignment.course.discipline} · Year {submission.assignment.course.year}</span></div>
        <strong>{submission.score}/{submission.assignment.maxPoints}</strong>
      </div>
      <p><b>Marking brief:</b> {submission.assignment.instructions}</p>
      <p><b>Learner:</b> {submission.learner.name} · {submission.learner.email}</p>
      <p><b>Original grader:</b> {submission.grader?.name || "Unavailable"}</p>
      {submission.feedback && <p><b>Original feedback:</b> {submission.feedback}</p>}
      <div className="moderation-submission">{submission.content || "The learner submitted supporting attachments."}</div>
      {submission.attachments?.length > 0 && <div className="moderation-attachments"><b>Submitted evidence</b>{submission.attachments.map(file => <button key={file.id} className="text-button" onClick={() => downloadAttachment(file)}>{file.fileName} · Download</button>)}</div>}
      <label>Independent moderation rationale
        <textarea value={feedback[submission.id] || ""} onChange={event => setFeedback(current => ({ ...current, [submission.id]: event.target.value }))} placeholder="Explain whether the rubric was applied consistently, whether the score is justified, and what must change if returning the work." rows={3}/>
      </label>
      <div className="moderation-actions">
        <button className="primary" onClick={() => review(submission, "APPROVE")} disabled={Boolean(busyId)}>Approve grade</button>
        <button className="secondary" onClick={() => review(submission, "RETURN")} disabled={Boolean(busyId)}>Return to original grader</button>
        {busyId === submission.id && <small>Saving decision…</small>}
      </div>
    </article>) : <p className="muted">No independent reviews are waiting. Only assignments configured for second marking appear here, and only when another instructor has graded the learner's submission.</p>}
    <button className="secondary" onClick={load} disabled={loading || Boolean(busyId)} style={{ marginTop: 12 }}>Refresh moderation queue</button>
  </section>;
}

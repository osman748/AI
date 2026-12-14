import React, { useEffect, useState } from 'react';

export default function CourseReadiness({ courseId, apiBase, account, onOpenCourse }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setData(null);
    setError('');
    if (!account || account.role !== 'LEARNER') return () => { active = false; };
    const token = localStorage.getItem('nova_token');
    if (!token) return () => { active = false; };
    setLoading(true);
    fetch(apiBase + '/api/courses/' + encodeURIComponent(courseId) + '/readiness', {
      headers: { Authorization: 'Bearer ' + token }
    }).then(async response => {
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Readiness information is unavailable.');
      return payload;
    }).then(payload => {
      if (active) setData(payload);
    }).catch(reason => {
      if (active) setError(reason.message || 'Readiness information is unavailable.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [apiBase, courseId, account?.id, account?.role]);

  if (!account || account.role !== 'LEARNER') {
    return <section className="learning-callout" aria-label="Programme progression guidance">
      <b>Programme progression</b>
      <p>Sign in with a learner account to see the preceding courses, your demonstrated mastery and any required preparation for this programme.</p>
    </section>;
  }
  if (loading) return <p role="status">Checking your programme readiness…</p>;
  if (error) return <p role="alert" className="api-error">{error}</p>;
  if (!data) return null;
  if (!data.readiness.length) return <section className="learning-callout" aria-label="Programme progression guidance">
    <b>Entry preparation</b>
    <p>No earlier course is recorded as a prerequisite for this programme. Review the course entry assumptions and ask an instructor if you want a readiness check.</p>
  </section>;

  return <section className="learning-callout" aria-label="Programme prerequisite readiness">
    <b>Programme progression and readiness</b>
    <p>Preparation is guidance, not an exclusion rule. Only an explicitly identified prerequisite is enforced at enrolment. A knowledge gap should lead to free remediation, not a paid-tool requirement.</p>
    <ul>
      {data.readiness.map(item => <li key={item.course.id} style={{ marginBottom: 10 }}>
        <strong>{item.course.title}</strong>
        <span> — {item.blocking ? 'Required before enrolment' : item.status === 'COMPLETED' ? 'Mastery demonstrated' : item.status === 'IN_PROGRESS' ? 'In progress · recommended progression' : 'Recommended preparation · not an enrolment block'}</span>
        <p>{item.rationale}</p>
        {item.totalLessons > 0 && <small>{item.masteredLessons}/{item.totalLessons} lessons mastered</small>}
        {item.status !== 'COMPLETED' && <p>{item.remediation}</p>}
        {onOpenCourse && <button type="button" className="text-button" onClick={() => onOpenCourse(item.course.slug)}>Open preparation course →</button>}
      </li>)}
    </ul>
    {data.enrolmentBlocked && <p role="status"><strong>Enrolment requirement:</strong> complete the shared Year 7 core and pass its mastery checks before entering a specialist studio.</p>}
  </section>;
}

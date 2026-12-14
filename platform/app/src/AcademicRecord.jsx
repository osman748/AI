import React, { useEffect, useState } from 'react';

export default function AcademicRecord({ apiBase, account }) {
  const [record, setRecord] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const loadRecord = async () => {
    const token = localStorage.getItem('nova_token');
    if (!token) throw new Error('Sign in again to view your academic record.');
    const response = await fetch(apiBase + '/api/me/academic-record', {
      headers: { Authorization: 'Bearer ' + token }
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || 'Your academic record could not be loaded.');
    setRecord(payload.record);
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadRecord().catch(reason => {
      if (active) setError(reason.message || 'Your academic record could not be loaded.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [apiBase, account?.id]);

  const downloadCsv = async () => {
    setDownloading(true);
    setError('');
    try {
      const token = localStorage.getItem('nova_token');
      const response = await fetch(apiBase + '/api/me/academic-record?format=csv', {
        headers: { Authorization: 'Bearer ' + token }
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.error || 'The learning record export could not be prepared.');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'nova-learning-record.csv';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (reason) {
      setError(reason.message || 'The learning record export could not be prepared.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) return <section className="panel"><p role="status">Loading your academic record…</p></section>;
  if (error && !record) return <section className="panel"><div className="api-error" role="alert">{error}</div></section>;
  if (!record) return null;

  return <div className="academic-record">
    <PageIntroFallback />
    <section className="panel" style={{ marginBottom: 18 }}>
      <div className="panel-title">Learner record <span>Generated {new Date(record.generatedAt).toLocaleString()}</span></div>
      <h2>{record.learner.name}</h2>
      <p className="muted">{record.learner.email}</p>
      <p>{record.disclaimer}</p>
      <button className="primary" type="button" onClick={downloadCsv} disabled={downloading}>
        {downloading ? 'Preparing export…' : 'Download learning record (CSV)'}
      </button>
      {error && <p className="api-error" role="alert">{error}</p>}
    </section>

    <section className="panel" style={{ marginBottom: 18 }}>
      <div className="panel-title">Course history <span>{record.courses.length} enrolments</span></div>
      {record.courses.length ? <div className="table-wrap"><table className="data-table">
        <thead><tr><th>Programme</th><th>Enrolment</th><th>Lessons</th><th>Mastery</th><th>Assessment evidence</th><th>Certificate</th></tr></thead>
        <tbody>{record.courses.map(course => <tr key={course.courseId}>
          <td><strong>{course.title}</strong><small>{course.discipline} · {course.year}</small></td>
          <td>{course.enrollmentStatus}<small>{new Date(course.enrolledAt).toLocaleDateString()}</small></td>
          <td>{course.completedLessons}/{course.totalLessons} completed</td>
          <td>{course.masteredLessons}/{course.totalLessons} mastered</td>
          <td>{course.quizAttempts} quiz attempts<small>{course.gradedAssignments} of {course.assignmentSubmissions} assignments graded</small></td>
          <td>{course.certificate ? <><strong>{course.certificate.status}</strong><small>{course.certificate.number}</small></> : 'Not issued'}</td>
        </tr>)}</tbody>
      </table></div> : <p className="muted">No course enrolments are recorded yet. Accepted faculty applications and course enrolments will appear here.</p>}
    </section>

    <section className="panel" style={{ marginBottom: 18 }}>
      <div className="panel-title">Assessment history <span>{record.assessments.length} records</span></div>
      {record.assessments.length ? record.assessments.map(item => <div className="admin-course" key={item.type + '-' + item.id}>
        <b>{item.title}</b>
        <span>{item.course.year} · {item.course.title} · {item.type} · {item.percentage === null ? (item.gradePending ? 'Grade pending independent moderation or marking' : item.status) : item.percentage + '%'} · {new Date(item.submittedAt).toLocaleDateString()}</span>
      </div>) : <p className="muted">No quiz attempts or assignment submissions are recorded yet.</p>}
    </section>

    <section className="panel">
      <div className="panel-title">Course certificates <span>{record.certificates.length} issued records</span></div>
      {record.certificates.length ? record.certificates.map(item => <div className="admin-course" key={item.number}>
        <b>{item.course.title}</b>
        <span>{item.number} · {item.status} · Issued {new Date(item.issuedAt).toLocaleDateString()}</span>
      </div>) : <p className="muted">No course certificates have been issued.</p>}
    </section>
  </div>;
}

function PageIntroFallback() {
  return <header className="page-intro"><div className="eyebrow">LEARNER SPACE · ACADEMIC RECORDS</div><h1>Your learning record</h1><p>Review your course history, progress, assessment outcomes and Nova course certificates. Download a portable CSV copy for your own records.</p></header>;
}

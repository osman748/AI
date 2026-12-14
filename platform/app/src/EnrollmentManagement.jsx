import React, { useCallback, useEffect, useMemo, useState } from 'react';

export default function EnrollmentManagement({ apiBase }) {
  const token = localStorage.getItem('nova_token');
  const headers = useMemo(() => ({ Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }), [token]);
  const [courses, setCourses] = useState([]);
  const [rows, setRows] = useState([]);
  const [queryInput, setQueryInput] = useState('');
  const [query, setQuery] = useState('');
  const [courseId, setCourseId] = useState('');
  const [status, setStatus] = useState('');
  const [cursor, setCursor] = useState('');
  const [nextCursor, setNextCursor] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [message, setMessage] = useState('');

  const loadCourses = useCallback(async () => {
    try {
      const response = await fetch(apiBase + '/api/instructor/courses', { headers });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load academic programmes.');
      setCourses(data.courses || []);
    } catch (error) {
      setMessage(error.message || 'Could not load academic programmes.');
    }
  }, [apiBase, headers]);

  const load = useCallback(async (options = {}) => {
    const pageCursor = options.cursor ?? cursor;
    setLoading(true);
    setMessage('');
    try {
      const params = new URLSearchParams({ limit: '25' });
      if (query) params.set('q', query);
      if (courseId) params.set('courseId', courseId);
      if (status) params.set('status', status);
      if (pageCursor) params.set('cursor', pageCursor);
      const response = await fetch(apiBase + '/api/admin/enrollments?' + params.toString(), { headers });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load enrolment records.');
      setRows(data.enrollments || []);
      setNextCursor(data.nextCursor || null);
      setCursor(pageCursor || '');
    } catch (error) {
      setMessage(error.message || 'Could not load enrolment records.');
    } finally {
      setLoading(false);
    }
  }, [apiBase, headers, query, courseId, status, cursor]);

  useEffect(() => { loadCourses(); }, [loadCourses]);
  useEffect(() => { load({ cursor: '' }); }, [query, courseId, status]);

  const applyFilters = () => {
    setHistory([]);
    setCursor('');
    const nextQuery = queryInput.trim();
    if (nextQuery === query) load({ cursor: '' });
    else setQuery(nextQuery);
  };

  const changeStatus = async (enrollment, nextStatus) => {
    if (nextStatus === "WITHDRAWN" && !window.confirm("Withdraw " + enrollment.user.name + " from " + enrollment.course.title + "?")) return;
    setBusyId(enrollment.id);
    setMessage('');
    try {
      const response = await fetch(apiBase + '/api/admin/enrollments/' + encodeURIComponent(enrollment.id) + '/status', {
        method: 'PATCH', headers, body: JSON.stringify({ status: nextStatus })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not update enrolment status.');
      setMessage(nextStatus === 'WITHDRAWN' ? 'Learner withdrawn from the programme.' : 'Learner enrolment reactivated.');
      await load();
    } catch (error) {
      setMessage(error.message || 'Could not update enrolment status.');
    } finally {
      setBusyId('');
    }
  };

  const goNext = () => {
    if (!nextCursor) return;
    setHistory(items => [...items, cursor]);
    load({ cursor: nextCursor });
  };
  const goPrevious = () => {
    if (!history.length) return;
    const previous = history[history.length - 1];
    setHistory(items => items.slice(0, -1));
    load({ cursor: previous });
  };

  return <section className="panel" style={{ marginTop: 18 }}>
    <div className="panel-title">Learner enrolment oversight <span>{rows.length} records on this page</span></div>
    <p className="muted">Review enrolments across the university, search by learner or programme, and activate or withdraw an enrolment. Course completion remains controlled by the academic mastery and assessment rules.</p>
    {message && <div className="feedback" role="status">{message}</div>}
    <div className="search-row">
      <input value={queryInput} onChange={event => setQueryInput(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') applyFilters(); }} placeholder="Search learner name, email or programme" aria-label="Search enrolments"/>
      <select value={courseId} onChange={event => { setCourseId(event.target.value); setHistory([]); setCursor(''); }} aria-label="Filter by academic programme">
        <option value="">All programmes</option>
        {courses.map(course => <option key={course.id} value={course.id}>Year {course.year} · {course.discipline} · {course.title}</option>)}
      </select>
      <select value={status} onChange={event => { setStatus(event.target.value); setHistory([]); setCursor(''); }} aria-label="Filter by enrolment status">
        <option value="">All statuses</option>
        <option value="ACTIVE">Active</option>
        <option value="COMPLETED">Completed</option>
        <option value="WITHDRAWN">Withdrawn</option>
      </select>
      <button className="secondary" onClick={applyFilters} disabled={loading}>Search</button>
    </div>
    {loading ? <p className="muted">Loading enrolment records…</p> : <>
      {rows.map(enrollment => <div className="admin-course" key={enrollment.id}>
        <div>
          <b>{enrollment.user.name}</b>
          <span>{enrollment.user.email}</span>
          <span>{enrollment.course.title} · {enrollment.course.discipline} · Year {enrollment.course.year}</span>
          <small>Enrolled {new Date(enrollment.enrolledAt).toLocaleDateString()}{enrollment.completedAt ? ' · Completed ' + new Date(enrollment.completedAt).toLocaleDateString() : ''}</small>
        </div>
        <div className="enrollment-admin-actions">
          <span className={'status-pill status-' + enrollment.status.toLowerCase()}>{enrollment.status}</span>
          {enrollment.status === 'ACTIVE' && <button className="secondary" onClick={() => changeStatus(enrollment, 'WITHDRAWN')} disabled={Boolean(busyId)}>Withdraw</button>}
          {enrollment.status === 'WITHDRAWN' && <button className="secondary" onClick={() => changeStatus(enrollment, 'ACTIVE')} disabled={Boolean(busyId)}>Reactivate</button>}
          {busyId === enrollment.id && <small>Saving…</small>}
        </div>
      </div>)}
      {!rows.length && <p className="muted">No enrolments match these filters.</p>}
      <div className="search-row" style={{ justifyContent: 'space-between', marginTop: 14 }}>
        <button className="secondary" onClick={goPrevious} disabled={!history.length || loading}>Previous page</button>
        <button className="secondary" onClick={goNext} disabled={!nextCursor || loading}>Next page</button>
      </div>
    </>}
  </section>;
}

import React, { useCallback, useEffect, useMemo, useState } from 'react';

export default function CourseInstructorAssignments({ apiBase }) {
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedInstructorId, setSelectedInstructorId] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('nova_token');

  const headers = useMemo(() => ({ Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }), [token]);

  const loadDirectory = useCallback(async () => {
    setLoading(true);
    setMessage('');
    try {
      const courseResponse = await fetch(apiBase + '/api/instructor/courses', { headers });
      const courseData = await courseResponse.json();
      if (!courseResponse.ok) throw new Error(courseData.error || 'Could not load academic programmes.');
      const allUsers = [];
      let cursor = null;
      do {
        const params = new URLSearchParams({ limit: '100' });
        if (cursor) params.set('cursor', cursor);
        const userResponse = await fetch(apiBase + '/api/admin/users?' + params.toString(), { headers });
        const userData = await userResponse.json();
        if (!userResponse.ok) throw new Error(userData.error || 'Could not load instructor accounts.');
        allUsers.push(...(userData.users || []));
        cursor = userData.nextCursor || null;
      } while (cursor);
      const nextCourses = courseData.courses || [];
      setCourses(nextCourses);
      setInstructors(allUsers.filter(user => user.role === 'INSTRUCTOR' && user.emailVerifiedAt));
      setSelectedCourseId(current => nextCourses.some(course => course.id === current) ? current : (nextCourses[0]?.id || ''));
    } catch (error) {
      setMessage(error.message || 'The instructor directory could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [apiBase, headers]);

  const loadAssignments = useCallback(async (courseId) => {
    if (!courseId) { setAssignments([]); return; }
    try {
      const response = await fetch(apiBase + '/api/admin/courses/' + encodeURIComponent(courseId) + '/instructors', { headers });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load course assignments.');
      setAssignments(data.assignments || []);
    } catch (error) {
      setMessage(error.message || 'Course assignments could not be loaded.');
    }
  }, [apiBase, headers]);

  useEffect(() => { loadDirectory(); }, [loadDirectory]);
  useEffect(() => { loadAssignments(selectedCourseId); }, [selectedCourseId, loadAssignments]);

  const assign = async () => {
    if (!selectedCourseId || !selectedInstructorId) return;
    setBusy(true); setMessage('');
    try {
      const response = await fetch(apiBase + '/api/admin/courses/' + encodeURIComponent(selectedCourseId) + '/instructors', {
        method: 'POST', headers, body: JSON.stringify({ instructorId: selectedInstructorId })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Instructor assignment failed.');
      setMessage(data.instructor?.name + ' assigned to ' + data.course?.title + '.');
      setSelectedInstructorId('');
      await loadAssignments(selectedCourseId);
    } catch (error) {
      setMessage(error.message || 'Instructor assignment failed.');
    } finally { setBusy(false); }
  };

  const unassign = async (instructorId) => {
    if (!selectedCourseId || !window.confirm('Remove this instructor from the selected course?')) return;
    setBusy(true); setMessage('');
    try {
      const response = await fetch(apiBase + '/api/admin/courses/' + encodeURIComponent(selectedCourseId) + '/instructors/' + encodeURIComponent(instructorId), { method: 'DELETE', headers });
      const data = response.status === 204 ? {} : await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not remove the instructor assignment.');
      setMessage('Instructor assignment removed.');
      await loadAssignments(selectedCourseId);
    } catch (error) {
      setMessage(error.message || 'Could not remove the instructor assignment.');
    } finally { setBusy(false); }
  };

  const selectedCourse = courses.find(course => course.id === selectedCourseId);
  const availableInstructors = instructors.filter(instructor => !assignments.some(item => item.instructorId === instructor.id));

  return <section className="panel" style={{ marginTop: 18 }}>
    <div className="panel-title">Course instructor allocation <span>{courses.length} programmes · {instructors.length} instructors</span></div>
    <p className="muted">Assign qualified instructor accounts to individual programmes. Instructors receive teaching and assessment permissions only for courses assigned to them; administrators retain university-wide access.</p>
    {message && <div className="feedback" role="status">{message}</div>}
    {loading ? <p className="muted">Loading courses and instructor accounts…</p> : <>
      {!courses.length ? <p className="muted">No programmes are available for allocation.</p> : <>
        <label className="field-label" htmlFor="allocation-course">Academic programme</label>
        <select id="allocation-course" value={selectedCourseId} onChange={event => setSelectedCourseId(event.target.value)} disabled={busy}>
          {courses.map(course => <option key={course.id} value={course.id}>Year {course.year} · {course.discipline} · {course.title}</option>)}
        </select>
        <div className="search-row" style={{ marginTop: 12 }}>
          <select aria-label="Select instructor to assign" value={selectedInstructorId} onChange={event => setSelectedInstructorId(event.target.value)} disabled={busy || !availableInstructors.length}>
            <option value="">Select an instructor account</option>
            {availableInstructors.map(instructor => <option key={instructor.id} value={instructor.id}>{instructor.name} · {instructor.email}</option>)}
          </select>
          <button onClick={assign} disabled={busy || !selectedInstructorId}>Assign instructor</button>
        </div>
        <div className="panel-title" style={{ marginTop: 18 }}>Assigned instructors <span>{assignments.length}</span></div>
        {assignments.map(item => <div className="admin-course" key={item.id}>
          <div><b>{item.instructor.name}</b><span>{item.instructor.email} · Assigned {new Date(item.assignedAt).toLocaleDateString()}</span></div>
          <button className="secondary" onClick={() => unassign(item.instructorId)} disabled={busy}>Remove</button>
        </div>)}
        {!assignments.length && <p className="muted">No instructors are assigned to {selectedCourse?.title || 'this programme'} yet.</p>}
      </>}
      {!instructors.length && <p className="muted">No instructor accounts found. Change a verified staff account's role to Instructor in User accounts before assigning it.</p>}
      <button className="secondary" onClick={loadDirectory} disabled={busy} style={{ marginTop: 12 }}>Refresh allocation data</button>
    </>}
  </section>;
}

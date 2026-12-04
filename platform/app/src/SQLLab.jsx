import React, { useState } from 'react';

const STARTER = `SELECT s.name, c.title
FROM students AS s
JOIN enrollments AS e ON e.student_id = s.id
JOIN courses AS c ON c.id = e.course_id
ORDER BY s.name, c.title;`;

function makeWorker() {
  const source = `
    self.onmessage = async ({ data }) => {
      try {
        importScripts('https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/sql-wasm.js');
        const SQL = await initSqlJs({ locateFile: file => 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/' + file });
        const db = new SQL.Database();
        db.run(`
          CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, programme TEXT NOT NULL);
          CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL, credits INTEGER NOT NULL CHECK (credits > 0));
          CREATE TABLE enrollments (student_id INTEGER NOT NULL REFERENCES students(id), course_id INTEGER NOT NULL REFERENCES courses(id), grade TEXT, PRIMARY KEY(student_id, course_id));
          INSERT INTO students VALUES (1, 'Ama Mensah', 'Computer Science'), (2, 'Kojo Asare', 'Mathematics'), (3, 'Esi Boateng', 'Computer Science');
          INSERT INTO courses VALUES (10, 'Programming Foundations', 3), (20, 'Discrete Mathematics', 3), (30, 'Database Systems', 4);
          INSERT INTO enrollments VALUES (1, 10, 'A'), (1, 30, 'B'), (2, 20, 'A'), (3, 10, 'B'), (3, 30, 'A');
        `);
        const results = db.exec(data.sql);
        const output = results.map(result => ({
          columns: result.columns,
          values: result.values.slice(0, 100).map(row => row.map(value => value === null ? 'NULL' : String(value)))
        }));
        const changed = db.getRowsModified();
        self.postMessage({ ok: true, results: output, changed });
        db.close();
      } catch (error) {
        self.postMessage({ ok: false, error: String(error && error.message || error) });
      }
    };
  `;
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

export default function SQLLab() {
  const [sql, setSql] = useState(STARTER);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('SQLite runs in a temporary browser WebAssembly database. The sample records reset for each run; no learner data is sent to the server.');
  const [running, setRunning] = useState(false);

  const run = () => {
    if (!sql.trim() || sql.length > 5000) {
      setStatus('Enter a SQL statement of 1–5,000 characters.');
      return;
    }
    setRunning(true);
    setResults([]);
    setStatus('Starting the local SQLite engine…');
    const worker = makeWorker();
    let settled = false;
    const finish = () => { if (!settled) { settled = true; worker.terminate(); setRunning(false); } };
    const timeout = setTimeout(() => {
      finish();
      setStatus('The query was stopped after 15 seconds. Simplify the statement and retry.');
    }, 15000);
    worker.onmessage = ({ data }) => {
      clearTimeout(timeout);
      finish();
      if (!data.ok) {
        setStatus('SQL error: ' + data.error);
        return;
      }
      setResults(data.results || []);
      const rowCount = (data.results || []).reduce((sum, result) => sum + result.values.length, 0);
      setStatus(data.results?.length ? rowCount + ' row(s) returned. Display is limited to 100 rows per result set.' : data.changed + ' row(s) changed. The database resets when you run the next query.');
    };
    worker.onerror = error => {
      clearTimeout(timeout);
      finish();
      setStatus('The local SQL runtime could not start. Check your connection and retry. ' + (error.message || ''));
    };
    worker.postMessage({ sql });
  };

  return <section className="panel assignment-panel sql-lab" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE DATABASE STUDIO</div>
    <h3>SQL query and relational-data lab</h3>
    <p className="muted">Explore a small relational database with students, courses and enrollments. Execute SELECT, JOIN, INSERT, UPDATE, CREATE TABLE and transaction statements in an isolated SQLite WebAssembly worker. The sample database resets for each run.</p>
    <label htmlFor="nova-sql-editor">SQL editor</label>
    <textarea id="nova-sql-editor" spellCheck="false" rows={9} value={sql} onChange={event => setSql(event.target.value)} />
    <div className="lab-actions">
      <button className="primary" onClick={run} disabled={running}>{running ? 'Executing…' : 'Run SQL'}</button>
      <button className="secondary" onClick={() => { setSql(STARTER); setResults([]); setStatus('Starter JOIN query restored.'); }} disabled={running}>Reset query</button>
    </div>
    <p className="lab-status" role="status">{status}</p>
    {results.map((result, index) => <div className="lesson-table-wrap query-results" key={index}>
      <table className="lesson-table">
        <thead><tr>{result.columns.map(column => <th key={column}>{column}</th>)}</tr></thead>
        <tbody>{result.values.map((row, rowIndex) => <tr key={rowIndex}>{row.map((value, columnIndex) => <td key={columnIndex}>{value}</td>)}</tr>)}</tbody>
      </table>
    </div>)}
    <details><summary>Database schema and guided challenges</summary>
      <p><code>students(id, name, programme)</code>, <code>courses(id, title, credits)</code> and <code>enrollments(student_id, course_id, grade)</code>. The enrollment table uses a composite primary key to prevent duplicate registrations.</p>
      <ol>
        <li>Filter students to the Computer Science programme with <code>WHERE</code>.</li>
        <li>Count enrollments per course with <code>GROUP BY</code> and <code>COUNT</code>.</li>
        <li>Find students with no enrollment using a <code>LEFT JOIN</code> and <code>IS NULL</code>.</li>
        <li>Attempt to insert a course with zero credits and explain the constraint error.</li>
      </ol>
    </details>
  </section>;
}

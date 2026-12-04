import React, { useEffect, useRef, useState } from 'react';

function starterFor(title = '') {
  const name = title.toLowerCase();
  if (/loop|iteration|generator/.test(name)) return 'numbers = [2, 4, 6, 8]\nfor number in numbers:\n    print(number, number ** 2)';
  if (/list|dictionary|data structure|collection/.test(name)) return 'scores = {"Ama": 82, "Kojo": 91, "Esi": 88}\nfor name, score in scores.items():\n    print(f"{name}: {score}")';
  if (/function|parameter|recursion/.test(name)) return 'def average(values):\n    if not values:\n        raise ValueError("values must not be empty")\n    return sum(values) / len(values)\n\nprint(average([4, 8, 12]))';
  if (/class|object|inheritance|composition/.test(name)) return 'class Course:\n    def __init__(self, title, credits):\n        self.title = title\n        self.credits = credits\n\ncourse = Course("Programming", 3)\nprint(course.title, course.credits)';
  return '# Write a small experiment for this lesson.\nvalues = [3, 1, 4, 1, 5]\nprint("Count:", len(values))\nprint("Sorted:", sorted(values))';
}

function makeWorker() {
  const bootstrap = JSON.stringify("import sys, io\n_nova_out = io.StringIO()\nsys.stdout = _nova_out\nsys.stderr = _nova_out");
  const outputRead = JSON.stringify("_nova_out.getvalue()");
  const source = [
    "let runtime;",
    "self.onmessage = async ({ data }) => {",
    "  try {",
    "    if (!runtime) {",
    "      importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');",
    "      runtime = await loadPyodide();",
    "      const denyNetwork = () => { throw new Error('Network access is disabled in this learning lab.'); };",
    "      self.fetch = denyNetwork;",
    "      self.XMLHttpRequest = class { constructor() { denyNetwork(); } };",
    "      self.WebSocket = class { constructor() { denyNetwork(); } };",
    "      self.EventSource = class { constructor() { denyNetwork(); } };",
    "      self.importScripts = denyNetwork;",
    "    }",
    "    await runtime.runPythonAsync(" + bootstrap + ");",
    "    await runtime.runPythonAsync(data.code);",
    "    const output = await runtime.runPythonAsync(" + outputRead + ");",
    "    self.postMessage({ ok: true, output });",
    "  } catch (error) {",
    "    self.postMessage({ ok: false, error: String(error) });",
    "  }",
    "};"
  ].join("\n");
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

export default function PythonConsole({ lessonTitle = '' }) {
  const [code, setCode] = useState(() => starterFor(lessonTitle));
  const [output, setOutput] = useState('');
  const [status, setStatus] = useState('Python executes locally in a browser WebAssembly worker. Your code is not uploaded to Nova.');
  const [running, setRunning] = useState(false);
  const workerRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    setCode(starterFor(lessonTitle));
    setOutput('');
    setStatus('Starter code loaded for this lesson.');
  }, [lessonTitle]);

  useEffect(() => () => {
    workerRef.current?.terminate();
    clearTimeout(timerRef.current);
  }, []);

  const run = () => {
    if (code.length > 12000) {
      setStatus('Keep the program below 12,000 characters.');
      return;
    }
    workerRef.current?.terminate();
    clearTimeout(timerRef.current);
    const worker = makeWorker();
    workerRef.current = worker;
    setRunning(true);
    setOutput('');
    setStatus('Starting Python… first run may take a few seconds.');
    timerRef.current = setTimeout(() => {
      worker.terminate();
      setRunning(false);
      setStatus('Execution stopped after 30 seconds. Check for an infinite loop or retry.');
    }, 30000);
    worker.onmessage = ({ data }) => {
      clearTimeout(timerRef.current);
      setRunning(false);
      if (data.ok) {
        setOutput(data.output || '(No output — use print() to display a value.)');
        setStatus('Program finished. Inspect the output, change an input and run it again.');
      } else {
        setOutput(data.error);
        setStatus('Python reported an error. Read the traceback and identify the failing line.');
      }
      worker.terminate();
    };
    worker.onerror = error => {
      clearTimeout(timerRef.current);
      setRunning(false);
      setStatus('The browser could not start Python. Check your connection and retry.');
      setOutput(error.message || 'Worker error');
      worker.terminate();
    };
    worker.postMessage({ code });
  };

  return <section className="python-lab" aria-label="Python practice console">
    <div className="python-lab-heading"><div><span className="eyebrow">PRACTICAL LAB · PYTHON</span><h3>Python practice console</h3></div><span className="lab-runtime">Browser WebAssembly</span></div>
    <p>Experiment with the current lesson's ideas. The code runs in a separate browser worker with a 30-second limit. It is not sent to Nova's API. Do not enter passwords, private records or secrets.</p>
    <label className="lab-editor-label" htmlFor="nova-python-console">Python editor</label>
    <textarea id="nova-python-console" spellCheck="false" value={code} onChange={event => setCode(event.target.value)} rows={10} />
    <div className="lab-actions">
      <button className="primary" onClick={run} disabled={running}>{running ? 'Running…' : 'Run Python'}</button>
      <button className="secondary" onClick={() => { setCode(starterFor(lessonTitle)); setOutput(''); setStatus('Lesson starter restored.'); }} disabled={running}>Reset starter</button>
    </div>
    <div className="lab-output"><b>Program output</b><pre>{output || 'Output will appear here after execution.'}</pre></div>
    <p className="lab-status" role="status">{status}</p>
  </section>;
}

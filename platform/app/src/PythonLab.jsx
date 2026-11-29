import React, { useEffect, useRef, useState } from 'react';

const STARTER = 'length = 8\\nwidth = 5\\narea = length * width\\nprint(f"Area: {area}")';
const EXPECTED = 'Area: 40';

function makeWorker() {
  const source = `
    let pyodidePromise;
    self.onmessage = async ({ data }) => {
      try {
        if (!pyodidePromise) {
          importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');
          pyodidePromise = loadPyodide();
        }
        const pyodide = await pyodidePromise;
        await pyodide.runPythonAsync("import sys, io\\n_nova_out = io.StringIO()\\nsys.stdout = _nova_out\\nsys.stderr = _nova_out");
        await pyodide.runPythonAsync(data.code);
        const output = await pyodide.runPythonAsync("_nova_out.getvalue()");
        self.postMessage({ ok: true, output });
      } catch (error) {
        self.postMessage({ ok: false, error: String(error) });
      }
    };
  `;
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

export default function PythonLab({ onPass = () => {}, onEdit = () => {} }) {
  const [code, setCode] = useState(STARTER);
  const [status, setStatus] = useState('Python runs locally in your browser using WebAssembly. Your code is not sent to Nova’s server.');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const workerRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => {
    workerRef.current?.terminate();
    clearTimeout(timerRef.current);
  }, []);

  const run = () => {
    workerRef.current?.terminate();
    clearTimeout(timerRef.current);
    const worker = makeWorker();
    workerRef.current = worker;
    setRunning(true);
    setOutput('');
    setStatus('Starting Python runtime… first run may take a few seconds.');
    timerRef.current = setTimeout(() => {
      worker.terminate();
      setRunning(false);
      setStatus('Execution stopped after 30 seconds. Check for an infinite loop or retry.');
    }, 30000);
    worker.onmessage = ({ data }) => {
      clearTimeout(timerRef.current);
      setRunning(false);
      if (data.ok) {
        setOutput(data.output || '(No output)');
        if (data.output.trim() === EXPECTED) { setStatus('Test passed: the rectangle area is 40 square units.'); onPass(); } else { setStatus('Execution finished. Compare the output with the expected result: Area: 40.'); onEdit(); }
      } else {
        setOutput(data.error);
        setStatus('Python reported an error. Read the traceback, identify the line, and try again.');
      }
      worker.terminate();
    };
    worker.onerror = error => {
      clearTimeout(timerRef.current);
      setRunning(false);
      setStatus('The browser could not start the Python runtime. Check your connection and retry.');
      setOutput(error.message || 'Worker error');
      worker.terminate();
    };
    worker.postMessage({ code });
  };

  return <section className="python-lab" aria-label="Python coding lab">
    <div className="python-lab-heading"><div><span className="eyebrow">PRACTICAL LAB · PYTHON</span><h3>Run and test your first program</h3></div><span className="lab-runtime">Browser-based Python</span></div>
    <p>Change the rectangle dimensions, run the program, and inspect the result. Then deliberately change <code>area</code> to <code>length + width</code> and observe why the output becomes incorrect.</p>
    <label className="lab-editor-label" htmlFor="nova-python-editor">Python editor</label>
    <textarea id="nova-python-editor" spellCheck="false" value={code} onChange={e => {setCode(e.target.value);onEdit();}} rows={9} />
    <div className="lab-actions"><button className="primary" onClick={run} disabled={running}>{running ? 'Running…' : 'Run Python'}</button><button className="secondary" onClick={() => {setCode(STARTER);setOutput('');setStatus('Starter program restored.');onEdit();}} disabled={running}>Reset example</button></div>
    <div className="lab-output"><b>Program output</b><pre>{output || 'Output will appear here after you run the program.'}</pre></div>
    <p className="lab-status" role="status">{status}</p>
    <details><summary>Expected result and reasoning</summary><p>With length 8 and width 5, the rectangle area is length × width = 8 × 5 = 40 square units. The program should print <code>Area: 40</code>. This checks both arithmetic and formatted output.</p></details>
  </section>;
}

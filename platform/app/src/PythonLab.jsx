import React, { useEffect, useRef, useState } from 'react';

const STARTER = `def rectangle_area(length, width):
    if length < 0 or width < 0:
        raise ValueError("Dimensions cannot be negative")
    return length * width

print(f"Area: {rectangle_area(8, 5)}")`;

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
        const denyNetwork = () => { throw new Error('Network access is disabled in this learning lab.'); };
        self.fetch = denyNetwork;
        self.XMLHttpRequest = class { constructor() { denyNetwork(); } };
        self.WebSocket = class { constructor() { denyNetwork(); } };
        self.EventSource = class { constructor() { denyNetwork(); } };
        self.importScripts = denyNetwork;
        await pyodide.runPythonAsync("import sys, io\\n_nova_out = io.StringIO()\\nsys.stdout = _nova_out\\nsys.stderr = _nova_out");
        await pyodide.runPythonAsync(data.code);
        const output = await pyodide.runPythonAsync("_nova_out.getvalue()");
        const passed = await pyodide.runPythonAsync(\`
_nova_fn = globals().get("rectangle_area")
_nova_cases = [((8, 5), 40), ((0, 7), 0), ((3, 7), 21)]
_nova_valid = callable(_nova_fn) and all(_nova_fn(args[0], args[1]) == expected for args, expected in _nova_cases)
_nova_rejects_negative = False
if callable(_nova_fn):
    try:
        _nova_fn(-2, 4)
    except ValueError:
        _nova_rejects_negative = True
_nova_valid and _nova_rejects_negative
\`);
        self.postMessage({ ok: true, output, passed: Boolean(passed) });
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
        if (data.passed) {
          setStatus('All four checks passed: three valid dimensions (including zero) and explicit rejection of a negative dimension. Your function meets this lab’s contract.');
          onPass();
        } else {
          setStatus('Your program ran, but the rectangle_area function did not pass all four checks. Check the function name, return value, multiplication logic and negative-dimension validation.');
          onEdit();
        }
      } else {
        setOutput(data.error);
        setStatus('Python reported an error. Read the traceback, identify the line, and try again.');
        onEdit();
      }
      worker.terminate();
    };
    worker.onerror = error => {
      clearTimeout(timerRef.current);
      setRunning(false);
      setStatus('The browser could not start the Python runtime. Check your connection and retry.');
      setOutput(error.message || 'Worker error');
      worker.terminate();
      onEdit();
    };
    worker.postMessage({ code });
  };

  return <section className="python-lab" aria-label="Python coding lab">
    <div className="python-lab-heading"><div><span className="eyebrow">PRACTICAL LAB · PYTHON</span><h3>Implement and test a rectangle-area function</h3></div><span className="lab-runtime">Browser-based Python</span></div>
    <p>Write a function named <code>rectangle_area(length, width)</code> that returns the product of its arguments. The lab runs your code locally in a WebAssembly Python runtime, then checks four inputs, including zero and negative values. Printing a hard-coded answer is not sufficient: the function itself must pass the tests.</p>
    <label className="lab-editor-label" htmlFor="nova-python-editor">Python editor</label>
    <textarea id="nova-python-editor" spellCheck="false" value={code} onChange={e => {setCode(e.target.value);onEdit();}} rows={10} />
    <div className="lab-actions"><button className="primary" onClick={run} disabled={running}>{running ? 'Running…' : 'Run code and tests'}</button><button className="secondary" onClick={() => {setCode(STARTER);setOutput('');setStatus('Starter function restored.');onEdit();}} disabled={running}>Reset example</button></div>
    <div className="lab-output"><b>Program output</b><pre>{output || 'Output will appear here after you run the program.'}</pre></div>
    <p className="lab-status" role="status">{status}</p>
    <details><summary>Test contract and reasoning</summary><p>The lab checks rectangle_area(8, 5) = 40, rectangle_area(0, 7) = 0 and rectangle_area(3, 7) = 21, then verifies that rectangle_area(-2, 4) raises ValueError. A rectangle cannot have a negative side length, so the domain contract rejects that input instead of returning a negative area.</p></details>
  </section>;
}

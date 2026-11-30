import React, { useMemo, useState } from 'react';

function buildSteps(input, algorithm) {
  const steps = [{ values: [...input], message: 'Initial array. Choose the next comparison.', comparisons: 0, swaps: 0 }];
  let values = [...input];
  let comparisons = 0;
  let swaps = 0;
  if (algorithm === 'BUBBLE') {
    for (let end = values.length - 1; end > 0; end--) {
      for (let index = 0; index < end; index++) {
        comparisons++;
        let message = 'Compare ' + values[index] + ' and ' + values[index + 1] + '.';
        if (values[index] > values[index + 1]) {
          [values[index], values[index + 1]] = [values[index + 1], values[index]];
          swaps++;
          message += ' They are out of order, so swap them.';
        } else message += ' They are already in order; keep them.';
        steps.push({ values: [...values], message, comparisons, swaps });
      }
    }
  } else {
    for (let index = 1; index < values.length; index++) {
      const key = values[index];
      let cursor = index - 1;
      while (cursor >= 0) {
        comparisons++;
        if (values[cursor] > key) {
          values[cursor + 1] = values[cursor];
          swaps++;
          steps.push({ values: [...values], message: 'The key ' + key + ' is smaller than ' + values[cursor] + '; shift ' + values[cursor] + ' one position right.', comparisons, swaps });
          cursor--;
        } else {
          steps.push({ values: [...values], message: 'The key ' + key + ' belongs after ' + values[cursor] + '; stop shifting.', comparisons, swaps });
          break;
        }
      }
      values[cursor + 1] = key;
      steps.push({ values: [...values], message: 'Insert key ' + key + ' at index ' + (cursor + 1) + '.', comparisons, swaps });
    }
  }
  steps.push({ values: [...values], message: 'Finished. The array is in non-decreasing order.', comparisons, swaps });
  return steps;
}

export default function AlgorithmLab() {
  const [raw, setRaw] = useState('7, 3, 5, 1, 8');
  const [algorithm, setAlgorithm] = useState('BUBBLE');
  const [step, setStep] = useState(0);
  const values = useMemo(() => {
    const parts = raw.split(',').map(value => value.trim());
    if (!parts.length || parts.length > 20 || parts.some(value => value === '')) return null;
    const numbers = parts.map(Number);
    return numbers.every(value => Number.isInteger(value) && Math.abs(value) <= 999) ? numbers : null;
  }, [raw]);
  const steps = useMemo(() => values ? buildSteps(values, algorithm) : [], [values, algorithm]);
  const current = steps[Math.min(step, Math.max(steps.length - 1, 0))];
  const max = Math.max(1, ...(current?.values || []).map(value => Math.abs(value)));
  const sorted = current?.values.every((value, index, array) => index === 0 || array[index - 1] <= value);

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE ALGORITHMS</div>
    <h3>Sorting algorithm visualizer</h3>
    <p className="muted">Watch each comparison and movement. Predict the next state before advancing, then compare the number of comparisons and swaps.</p>
    <label>Input values (1–20 integers, comma-separated)
      <input value={raw} onChange={event => { setRaw(event.target.value); setStep(0); }} />
    </label>
    <label>Algorithm
      <select value={algorithm} onChange={event => { setAlgorithm(event.target.value); setStep(0); }}>
        <option value="BUBBLE">Bubble sort</option>
        <option value="INSERTION">Insertion sort</option>
      </select>
    </label>
    {!values && <p className="api-error">Enter up to 20 whole numbers between −999 and 999.</p>}
    {values && current && <>
      <div className="algorithm-bars" role="img" aria-label={'Array state: ' + current.values.join(', ')}>
        {current.values.map((value, index) => <div className="algorithm-bar" key={index} style={{ height: (24 + Math.abs(value) / max * 110) + 'px' }}><b>{value}</b><small>{index}</small></div>)}
      </div>
      <p className="algorithm-step" aria-live="polite">{current.message}</p>
      <div className="algorithm-metrics"><span>Step {step} / {steps.length - 1}</span><span>Comparisons: {current.comparisons}</span><span>Swaps/shifts: {current.swaps}</span><b>{sorted ? 'Sorted' : 'In progress'}</b></div>
      <div className="button-row">
        <button className="secondary" onClick={() => setStep(0)} disabled={step === 0}>Reset</button>
        <button className="primary" onClick={() => setStep(value => Math.min(value + 1, steps.length - 1))} disabled={step >= steps.length - 1}>Next step</button>
        <button className="secondary" onClick={() => setStep(steps.length - 1)} disabled={step >= steps.length - 1}>Show result</button>
      </div>
    </>}
    <p className="muted">Bubble sort and insertion sort both have O(n²) worst-case time. Insertion sort is adaptive on nearly sorted input; compare its shift count and comparisons with bubble sort on the same data.</p>
  </section>;
}

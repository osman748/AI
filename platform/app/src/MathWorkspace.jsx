import React, { useMemo, useState } from 'react';

function evaluate(coefficients, x) {
  return coefficients.reduce((value, coefficient) => value * x + coefficient, 0);
}

export default function MathWorkspace() {
  const [raw, setRaw] = useState('1, 0, -4, 1');
  const [xValue, setXValue] = useState('2');
  const parsed = useMemo(() => {
    const parts = raw.split(',').map(part => part.trim());
    if (!parts.length || parts.length > 8 || parts.some(part => part === '')) return null;
    const values = parts.map(Number);
    return values.every(Number.isFinite) ? values : null;
  }, [raw]);
  const x = Number(xValue);
  const result = useMemo(() => {
    if (!parsed || !Number.isFinite(x)) return null;
    const derivative = parsed.slice(0, -1).map((coefficient, index) => coefficient * (parsed.length - 1 - index));
    return { value: evaluate(parsed, x), slope: derivative.length ? evaluate(derivative, x) : 0, derivative };
  }, [parsed, x]);
  const plot = useMemo(() => {
    if (!parsed) return null;
    const samples = Array.from({ length: 121 }, (_, index) => {
      const px = -5 + index / 12;
      return { x: px, y: evaluate(parsed, px) };
    });
    const min = Math.min(...samples.map(point => point.y));
    const max = Math.max(...samples.map(point => point.y));
    const span = Math.max(max - min, 1);
    const points = samples.map(point => ({
      x: 30 + (point.x + 5) * 54,
      y: 170 - ((point.y - min) / span) * 140
    }));
    return { path: points.map((point, index) => (index ? 'L' : 'M') + point.x.toFixed(2) + ' ' + point.y.toFixed(2)).join(' '), min, max, hasZero: min <= 0 && max >= 0, zeroY: 170 - ((0 - min) / span) * 140 };
  }, [parsed]);
  const format = value => Number(value.toFixed(5)).toString();

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE MATHEMATICS</div>
    <h3>Polynomial and derivative workspace</h3>
    <p className="muted">Enter polynomial coefficients from highest power to constant term. For example, 1, 0, -4, 1 represents f(x) = x³ − 4x + 1. The workspace evaluates f(x), derives f′(x) and plots the function without executing user-supplied code.</p>
    <label>Polynomial coefficients
      <input value={raw} onChange={event => setRaw(event.target.value)} aria-label="Polynomial coefficients" />
    </label>
    <label>Evaluate at x
      <input type="number" value={xValue} onChange={event => setXValue(event.target.value)} />
    </label>
    {!parsed && <p className="api-error">Enter 1–8 finite numeric coefficients separated by commas.</p>}
    {parsed && result && <div className="math-results">
      <p><b>f({format(x)}) = {format(result.value)}</b></p>
      <p><b>f′({format(x)}) = {format(result.slope)}</b></p>
      <p className="muted">Derivative coefficients: {result.derivative.length ? result.derivative.map(format).join(', ') : '0'} (highest power first)</p>
    </div>}
    {plot && <div className="math-plot">
      <svg viewBox="0 0 600 200" role="img" aria-label="Polynomial graph from x equals minus five to five">
        {plot.hasZero && <line x1="30" y1={plot.zeroY} x2="570" y2={plot.zeroY} stroke="currentColor" opacity=".35"/>}
        <line x1="300" y1="20" x2="300" y2="180" stroke="currentColor" opacity=".35"/>
        <path d={plot.path} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <small>Graph window: x ∈ [−5, 5]; plotted y-range {format(plot.min)} to {format(plot.max)}.</small>
    </div>}
    <p className="muted">Check the derivative independently using the power rule. Then compare the sign of f′(x) with whether the plotted curve is increasing or decreasing near your selected x-value.</p>
  </section>;
}

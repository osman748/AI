import React, { useMemo, useState } from 'react';

function parsePoints(raw) {
  const parts = raw.split(';').map(part => part.trim()).filter(Boolean);
  if (!parts.length || parts.length > 30) return null;
  const points = parts.map(part => {
    const pair = part.split(',').map(value => value.trim());
    if (pair.length !== 2 || pair.some(value => value === '')) return null;
    const x = Number(pair[0]);
    const y = Number(pair[1]);
    return Number.isFinite(x) && Number.isFinite(y) && Math.abs(x) <= 1000 && Math.abs(y) <= 1000 ? { x, y } : null;
  });
  return points.every(Boolean) ? points : null;
}

function train(points, learningRate, steps) {
  let weight = 0;
  let bias = 0;
  const loss = () => points.reduce((sum, point) => sum + (weight * point.x + bias - point.y) ** 2, 0) / points.length;
  const initialLoss = loss();
  for (let step = 0; step < steps; step++) {
    let weightGradient = 0;
    let biasGradient = 0;
    for (const point of points) {
      const error = weight * point.x + bias - point.y;
      weightGradient += error * point.x;
      biasGradient += error;
    }
    weightGradient = 2 * weightGradient / points.length;
    biasGradient = 2 * biasGradient / points.length;
    weight -= learningRate * weightGradient;
    bias -= learningRate * biasGradient;
    if (!Number.isFinite(weight) || !Number.isFinite(bias)) return null;
  }
  return { weight, bias, initialLoss, finalLoss: loss() };
}

export default function MLLab() {
  const [raw, setRaw] = useState('1,2; 2,4; 3,5; 4,8; 5,10');
  const [learningRate, setLearningRate] = useState('0.02');
  const [steps, setSteps] = useState('200');
  const points = useMemo(() => parsePoints(raw), [raw]);
  const rate = Number(learningRate);
  const count = Number(steps);
  const valid = Number.isFinite(rate) && rate > 0 && rate <= 0.2 && Number.isInteger(count) && count >= 1 && count <= 2000;
  const model = useMemo(() => points && valid ? train(points, rate, count) : null, [points, rate, count, valid]);
  const chart = useMemo(() => {
    if (!points || !model) return null;
    const xMin = Math.min(0, ...points.map(point => point.x));
    const xMax = Math.max(1, ...points.map(point => point.x));
    const yValues = [...points.map(point => point.y), model.weight * xMin + model.bias, model.weight * xMax + model.bias];
    const yMin = Math.min(0, ...yValues);
    const yMax = Math.max(1, ...yValues);
    const xSpan = Math.max(1, xMax - xMin);
    const ySpan = Math.max(1, yMax - yMin);
    const px = x => 40 + (x - xMin) / xSpan * 520;
    const py = y => 170 - (y - yMin) / ySpan * 140;
    return {
      points: points.map(point => ({ x: px(point.x), y: py(point.y) })),
      line: 'M ' + px(xMin) + ' ' + py(model.weight * xMin + model.bias) + ' L ' + px(xMax) + ' ' + py(model.weight * xMax + model.bias)
    };
  }, [points, model]);
  const fmt = value => Number(value.toFixed(5)).toString();

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE MACHINE LEARNING</div>
    <h3>Linear regression and gradient descent</h3>
    <p className="muted">Fit y = wx + b to a small dataset. The lab runs batch gradient descent, reports mean squared error and plots the fitted line. No external service or uploaded dataset is required.</p>
    <label>Training points (x,y pairs separated by semicolons)
      <textarea rows={3} value={raw} onChange={event => setRaw(event.target.value)} />
    </label>
    <div className="ml-controls">
      <label>Learning rate
        <input type="number" min="0.001" max="0.2" step="0.001" value={learningRate} onChange={event => setLearningRate(event.target.value)} />
      </label>
      <label>Training steps (1–2000)
        <input type="number" min="1" max="2000" value={steps} onChange={event => setSteps(event.target.value)} />
      </label>
    </div>
    {!points && <p className="api-error">Enter 1–30 valid numeric x,y pairs, separated by semicolons.</p>}
    {points && !valid && <p className="api-error">Use a learning rate above 0 and at most 0.2, and 1–2000 whole-number steps.</p>}
    {points && valid && !model && <p className="api-error">Training diverged. Reduce the learning rate or review the data scale.</p>}
    {model && chart && <>
      <div className="math-results">
        <p><b>Model: y = {fmt(model.weight)}x + {fmt(model.bias)}</b></p>
        <p>Initial MSE: {fmt(model.initialLoss)} · Final MSE: {fmt(model.finalLoss)}</p>
      </div>
      <div className="math-plot">
        <svg viewBox="0 0 600 200" role="img" aria-label="Training data and fitted linear regression line">
          <line x1="40" y1="170" x2="560" y2="170" stroke="currentColor" opacity=".35"/>
          <line x1="40" y1="20" x2="40" y2="170" stroke="currentColor" opacity=".35"/>
          <path d={chart.line} fill="none" stroke="currentColor" strokeWidth="2.5"/>
          {chart.points.map((point, index) => <circle key={index} cx={point.x} cy={point.y} r="5" fill="currentColor"/>)}
        </svg>
        <small>Observed points and fitted model; axes are scaled to the supplied dataset.</small>
      </div>
    </>}
    <p className="muted">Change the learning rate and step count. Explain why an excessive learning rate can overshoot the minimum and why a low training error does not prove generalisation.</p>
  </section>;
}

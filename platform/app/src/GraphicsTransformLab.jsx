import React, { useMemo, useState } from 'react';

export default function GraphicsTransformLab() {
  const [x, setX] = useState('1');
  const [y, setY] = useState('0');
  const [sx, setSx] = useState('2');
  const [sy, setSy] = useState('1');
  const [angle, setAngle] = useState('90');
  const [tx, setTx] = useState('3');
  const [ty, setTy] = useState('4');
  const values = [x, y, sx, sy, angle, tx, ty].map(Number);
  const valid = values.every(Number.isFinite) && values.every(value => Math.abs(value) <= 10000);
  const result = useMemo(() => {
    if (!valid) return null;
    const [px, py, scaleX, scaleY, degrees, translateX, translateY] = values;
    const radians = degrees * Math.PI / 180;
    const cosine = Math.cos(radians);
    const sine = Math.sin(radians);
    const a = cosine * scaleX;
    const b = -sine * scaleY;
    const c = sine * scaleX;
    const d = cosine * scaleY;
    return {
      matrix: [[a, b, translateX], [c, d, translateY], [0, 0, 1]],
      x: a * px + b * py + translateX,
      y: c * px + d * py + translateY
    };
  }, [valid, ...values]);

  const fields = [
    ['Point x', x, setX], ['Point y', y, setY], ['Scale x', sx, setSx], ['Scale y', sy, setSy],
    ['Rotation (degrees)', angle, setAngle], ['Translate x', tx, setTx], ['Translate y', ty, setTy]
  ];

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE COMPUTER GRAPHICS STUDIO</div>
    <h3>2D affine transformation workspace</h3>
    <p className="muted">Transform a point by scaling, then rotating, then translating it. Inspect the equivalent homogeneous-coordinate matrix. This models a common graphics pipeline operation; it does not render a live GPU scene.</p>
    <div className="ml-controls">
      {fields.map(([label, value, setter]) => <label key={label}>{label}
        <input type="number" value={value} onChange={event => setter(event.target.value)} />
      </label>)}
    </div>
    {!valid && <p className="api-error" role="alert">Use finite numeric values between −10,000 and 10,000.</p>}
    {result && <>
      <div className="algorithm-metrics">
        <span>Transformed x <b>{result.x.toFixed(4)}</b></span>
        <span>Transformed y <b>{result.y.toFixed(4)}</b></span>
        <span>Order <b>Scale → Rotate → Translate</b></span>
      </div>
      <h4>Homogeneous transformation matrix</h4>
      <div className="lesson-table-wrap">
        <table className="lesson-table">
          <tbody>{result.matrix.map((row, index) => <tr key={index}>{row.map((value, col) => <td key={col}>{Math.abs(value) < 1e-10 ? '0' : value.toFixed(4)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="muted">Input point: ({x}, {y}) · Output point: ({result.x.toFixed(4)}, {result.y.toFixed(4)})</p>
    </>}
    <details><summary>Matrix derivation</summary>
      <p>Using column vectors, the combined matrix is T × R × S. The scale is applied first, then the rotation, then translation. Matrix order matters: changing the order generally changes the result. In homogeneous coordinates, translation becomes part of a 3×3 matrix so all three operations can be composed with matrix multiplication.</p>
    </details>
  </section>;
}

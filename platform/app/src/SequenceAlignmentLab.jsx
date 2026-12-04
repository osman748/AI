import React, { useMemo, useState } from 'react';

function align(a, b, match = 2, mismatch = -1, gap = -2) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const matrix = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let i = 1; i < rows; i++) matrix[i][0] = i * gap;
  for (let j = 1; j < cols; j++) matrix[0][j] = j * gap;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const diagonal = matrix[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? match : mismatch);
      const up = matrix[i - 1][j] + gap;
      const left = matrix[i][j - 1] + gap;
      matrix[i][j] = Math.max(diagonal, up, left);
    }
  }
  let i = a.length;
  let j = b.length;
  let alignedA = '';
  let alignedB = '';
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const score = a[i - 1] === b[j - 1] ? match : mismatch;
      if (matrix[i][j] === matrix[i - 1][j - 1] + score) {
        alignedA = a[i - 1] + alignedA;
        alignedB = b[j - 1] + alignedB;
        i--; j--; continue;
      }
    }
    if (i > 0 && matrix[i][j] === matrix[i - 1][j] + gap) {
      alignedA = a[i - 1] + alignedA;
      alignedB = '-' + alignedB;
      i--;
    } else {
      alignedA = '-' + alignedA;
      alignedB = b[j - 1] + alignedB;
      j--;
    }
  }
  return { matrix, score: matrix[a.length][b.length], alignedA, alignedB };
}

export default function SequenceAlignmentLab() {
  const [sequenceA, setSequenceA] = useState('GATTACA');
  const [sequenceB, setSequenceB] = useState('GCATGCT');
  const valid = /^[ACGT]{1,12}$/i.test(sequenceA) && /^[ACGT]{1,12}$/i.test(sequenceB);
  const result = useMemo(() => valid ? align(sequenceA.toUpperCase(), sequenceB.toUpperCase()) : null, [sequenceA, sequenceB, valid]);
  const a = sequenceA.toUpperCase();
  const b = sequenceB.toUpperCase();

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE BIOINFORMATICS STUDIO</div>
    <h3>DNA global sequence-alignment lab</h3>
    <p className="muted">Use the Needleman–Wunsch dynamic-programming algorithm to align two short DNA sequences. The default scoring scheme is match +2, mismatch −1 and gap −2. This small teaching model is not a clinical or research-grade variant-calling tool.</p>
    <div className="ml-controls">
      <label>Sequence A (A, C, G, T)
        <input value={sequenceA} onChange={event => setSequenceA(event.target.value)} maxLength={12} />
      </label>
      <label>Sequence B (A, C, G, T)
        <input value={sequenceB} onChange={event => setSequenceB(event.target.value)} maxLength={12} />
      </label>
    </div>
    {!valid && <p className="api-error" role="alert">Enter 1–12 DNA bases (A, C, G or T) in each sequence.</p>}
    {result && <>
      <div className="algorithm-metrics">
        <span>Optimal global score <b>{result.score}</b></span>
        <span>Match / mismatch / gap <b>+2 / −1 / −2</b></span>
        <span>Time complexity <b>O(mn)</b></span>
      </div>
      <div className="saved-note">
        <b>One optimal alignment</b>
        <p><code>{result.alignedA}</code></p>
        <p><code>{result.alignedB}</code></p>
        <p>Identical aligned positions: {result.alignedA.split('').filter((base, index) => base === result.alignedB[index] && base !== '-').length}</p>
      </div>
      <h4>Dynamic-programming score matrix</h4>
      <div className="lesson-table-wrap">
        <table className="lesson-table">
          <thead><tr><th> </th><th>∅</th>{b.split('').map((base, index) => <th key={index}>{base}</th>)}</tr></thead>
          <tbody>{result.matrix.map((row, index) => <tr key={index}><th>{index === 0 ? '∅' : a[index - 1]}</th>{row.map((value, col) => <td key={col}>{value}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </>}
    <details><summary>Scoring and interpretation</summary>
      <p>Each cell stores the best score among aligning the current bases (diagonal), inserting a gap in sequence B (up), or inserting a gap in sequence A (left). The final cell is the optimal global alignment score. Traceback recovers one optimal alignment; ties can produce several equally scoring alignments.</p>
      <p>Global alignment is appropriate when the sequences are expected to be broadly comparable in length and coverage. Local alignment (for example, Smith–Waterman) instead finds the best matching subsequences.</p>
    </details>
  </section>;
}

import React, { useMemo, useState } from 'react';

const DOCUMENTS = [
  { id: 'D1', title: 'Distributed systems', text: 'Distributed systems use replication and consensus to coordinate nodes across a network.' },
  { id: 'D2', title: 'Database systems', text: 'Database systems store records, enforce constraints and support SQL queries.' },
  { id: 'D3', title: 'Consensus protocols', text: 'Consensus protocols replicate logs across distributed nodes and preserve agreement.' },
  { id: 'D4', title: 'Search ranking', text: 'Web search ranks documents using term frequency and inverse document frequency.' }
];

function tokenize(text) {
  return text.toLocaleLowerCase().match(/[a-z0-9]+/g) || [];
}

function rankDocuments(query) {
  const docs = DOCUMENTS.map(document => ({ ...document, terms: tokenize(document.text) }));
  const queryTerms = [...new Set(tokenize(query))];
  const stats = queryTerms.map(term => {
    const documentFrequency = docs.filter(document => document.terms.includes(term)).length;
    return { term, documentFrequency, idf: Math.log((docs.length + 1) / (documentFrequency + 1)) + 1 };
  });
  const weights = new Map(stats.map(item => [item.term, item.idf]));
  const scored = docs.map(document => {
    const vector = stats.map(item => {
      const count = document.terms.filter(term => term === item.term).length;
      return (count / Math.max(1, document.terms.length)) * item.idf;
    });
    const queryVector = stats.map(item => weights.get(item.term));
    const dot = vector.reduce((sum, value, index) => sum + value * queryVector[index], 0);
    const normA = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
    const normB = Math.sqrt(queryVector.reduce((sum, value) => sum + value * value, 0));
    const score = normA && normB ? dot / (normA * normB) : 0;
    return { ...document, score };
  }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return { stats, scored, queryTerms };
}

export default function TFIDFLab() {
  const [query, setQuery] = useState('distributed consensus');
  const result = useMemo(() => rankDocuments(query), [query]);

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE INFORMATION RETRIEVAL STUDIO</div>
    <h3>TF-IDF and document-ranking lab</h3>
    <p className="muted">Search a small fixed corpus. The lab calculates smoothed inverse document frequency, term-frequency weights and cosine similarity, then ranks the documents. All calculations run locally in your browser.</p>
    <label htmlFor="nova-search-query">Search query</label>
    <input id="nova-search-query" value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. database SQL" />
    <h4>Query-term statistics</h4>
    {result.stats.length ? <div className="lesson-table-wrap">
      <table className="lesson-table">
        <thead><tr><th>Term</th><th>Document frequency (df)</th><th>Smoothed IDF</th></tr></thead>
        <tbody>{result.stats.map(item => <tr key={item.term}><td>{item.term}</td><td>{item.documentFrequency} / {DOCUMENTS.length}</td><td>{item.idf.toFixed(4)}</td></tr>)}</tbody>
      </table>
    </div> : <p className="muted">Enter at least one letter or number to form a query.</p>}
    <h4>Ranked documents</h4>
    <ol className="search-ranking">
      {result.scored.map(document => <li key={document.id}>
        <div><b>{document.title}</b><small>{document.id} · cosine score {document.score.toFixed(4)}</small></div>
        <p>{document.text}</p>
      </li>)}
    </ol>
    <details><summary>How the score is calculated</summary>
      <p>For each query term, this lab uses smoothed IDF = ln((N + 1) / (df + 1)) + 1. Document TF is the term count divided by document length. It multiplies TF by IDF, then compares the document and query vectors with cosine similarity. This is an instructional baseline, not a production search engine.</p>
      <p>Limitations: the tokenizer is deliberately simple; there is no stemming, stop-word removal, phrase search, field weighting, relevance feedback or neural reranking. The tiny corpus is only for transparent calculation.</p>
    </details>
  </section>;
}

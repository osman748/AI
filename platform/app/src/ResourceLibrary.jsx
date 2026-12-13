import React, {useMemo, useState} from 'react';
import {resourceCatalog} from './resourceCatalog.js';

export default function ResourceLibrary(){
 const [query,setQuery]=useState('');
 const [discipline,setDiscipline]=useState('All disciplines');
 const [type,setType]=useState('All types');
 const [access,setAccess]=useState('All access types');
 const disciplines=useMemo(()=>['All disciplines',...Array.from(new Set(resourceCatalog.flatMap(r=>r.discipline.split('; ')))).sort()],[ ]);
 const types=useMemo(()=>['All types',...Array.from(new Set(resourceCatalog.map(r=>r.type))).sort()],[ ]);
 const accesses=useMemo(()=>['All access types',...Array.from(new Set(resourceCatalog.map(r=>r.access))).sort()],[ ]);
 const filtered=resourceCatalog.filter(r=>{
  const text=[r.title,r.discipline,r.type,r.access,r.cost,r.note].join(' ').toLowerCase();
  const matches=text.includes(query.toLowerCase());
  const d=discipline==='All disciplines'||r.discipline.split('; ').includes(discipline)||r.discipline==='Cross-disciplinary';
  return matches&&d&&(type==='All types'||r.type===type)&&(access==='All access types'||r.access===access);
 });
 return <><div className="page-intro"><div className="eyebrow">OPEN KNOWLEDGE · VERIFIED ACCESS LABELS</div><h1>Resource library</h1><p>Find books, journals, dictionaries, lectures, datasets, software and simulators. Access and licence conditions are shown honestly; some items require a university library or paid licence.</p></div>
 <section className="panel" style={{marginBottom:16}}><div className="search-controls"><input aria-label="Search resources" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title, subject, tool, language or topic…"/><select aria-label="Filter by discipline" value={discipline} onChange={e=>setDiscipline(e.target.value)}>{disciplines.map(x=><option key={x}>{x}</option>)}</select><select aria-label="Filter by resource type" value={type} onChange={e=>setType(e.target.value)}>{types.map(x=><option key={x}>{x}</option>)}</select><select aria-label="Filter by access" value={access} onChange={e=>setAccess(e.target.value)}>{accesses.map(x=><option key={x}>{x}</option>)}</select></div><p className="api-footnote">{filtered.length} of {resourceCatalog.length} curated starting resources. Entries are discovery links, not a claim that Nova owns subscriptions or licences. Check current terms and edition before adoption.</p></section>
 <div className="resource-list">{filtered.map(r=><article className="resource-card" key={r.id}><div className="resource-icon">↗</div><div className="resource-info"><div className="resource-meta">{r.discipline} · {r.type} · {r.access}</div><h3>{r.title}</h3><p className="resource-cost"><strong>Price/access:</strong> {r.cost}</p><p>{r.note}</p><a href={r.url} target="_blank" rel="noopener noreferrer">{r.url} ↗</a></div></article>)}</div>
 {!filtered.length&&<section className="panel"><p className="muted">No resources match those filters. Try a broader search or reset the filters.</p><button className="secondary" onClick={()=>{setQuery('');setDiscipline('All disciplines');setType('All types');setAccess('All access types');}}>Reset filters</button></section>}
 </>;
}

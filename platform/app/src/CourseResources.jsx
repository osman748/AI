import React from 'react';
import { resourceCatalog } from './resourceCatalog.js';

const disciplineIds = {
  'Computer Science': ['r-python-docs','r-mdn','r-git','r-opendsa','r-linux-manpages','r-postgresql','r-owasp','r-docker','r-kubernetes','r-huggingface','r-pytorch','r-rust-book','r-go-docs'],
  'Mathematics': ['r-openstax','r-sagemath','r-octave','r-geogebra','r-desmos','r-matlab','r-r','r-crossref','r-zotero'],
  'Physics': ['r-openstax','r-mitocw','r-phET','r-tracker','r-octave','r-geogebra','r-nistchem','r-matlab'],
  'Engineering': ['r-openstax','r-freecad','r-kicad','r-openmodelica','r-openfoam','r-octave','r-qgis','r-simulink','r-tracker'],
  'Chemistry': ['r-libretexts','r-chemcollective','r-pubchem','r-nistchem','r-avogadro','r-jmol','r-phET','r-crossref'],
  'Biology': ['r-openstax','r-ncbi','r-uniprot','r-ensembl','r-gbif','r-ourworld','r-jmol','r-phET','r-crossref'],
  'Arts & Humanities': ['r-openlearn','r-jstor','r-internetarchive','r-collins','r-lerobert','r-cnrtl','r-larousse','r-wordreference','r-tv5','r-rfi','r-perseus','r-gutenberg','r-europeana','r-met','r-smithsonian','r-audacity','r-musescore','r-krita','r-inkscape','r-blender'],
  'Social Sciences': ['r-openstax','r-jstor','r-r','r-jasp','r-jamovi','r-pspp','r-worldbank','r-gss','r-ourworld','r-qgis','r-doaj','r-zotero'],
  'Business & Management': ['r-openstax','r-worldbank','r-gss','r-bog','r-r','r-jasp','r-jamovi','r-pspp','r-libreoffice','r-zotero'],
  'Bible Studies': ['r-bibleodyssey','r-stepbible','r-netbible','r-worldenglishbible','r-codexsinaiticus','r-deadseascrolls','r-sbl','r-bibleproject','r-yale-religion']
};
const stageIds = {
  1: ['r-openstax','r-openlearn','r-oercommons'],
  2: ['r-mitocw','r-libretexts','r-geogebra'],
  3: ['r-doaj','r-scholar','r-crossref'],
  4: ['r-semantic','r-zotero','r-doab'],
  5: ['r-scholar','r-crossref','r-doaj'],
  6: ['r-semantic','r-zotero','r-doab'],
  7: ['r-scholar','r-crossref','r-zotero']
};
const labels = {
  1: 'Foundations: core concepts and guided exploration',
  2: 'Intermediate: methods, modelling and structured practice',
  3: 'Advanced: disciplinary theory and evidence-based analysis',
  4: 'Advanced: specialist methods and critical evaluation',
  5: 'Advanced: synthesis, design and applied investigation',
  6: 'Research: reproducible methods and specialist tools',
  7: 'Research and capstone: primary literature and scholarly workflow'
};
export default function CourseResources({ course, onBrowse }) {
  const discipline = course?.discipline || 'Computer Science';
  const year = Number(String(course?.year || '').match(/[1-7]/)?.[0] || 1);
  const disciplineRecords = disciplineIds[discipline] || disciplineIds['Computer Science'];
  const stageRecords = stageIds[Math.min(7,Math.max(1,year))] || [];
  const ids = [...new Set([...disciplineRecords.slice(0, 5), ...stageRecords, ...disciplineRecords.slice(5)])];
  const records = ids.map(id => resourceCatalog.find(item => item.id === id)).filter(Boolean);
  const selected = records.slice(0, 8);
  const managed = Array.isArray(course?.resources) ? course.resources : [];
  return <section className="panel" style={{marginTop:18}}>
    <div className="panel-title">Resources for this course <span>{managed.length + selected.length} resources</span></div>
    <p className="muted">{labels[Math.min(7,Math.max(1,year))]}. These are discipline- and stage-aligned discovery links, not a claim that every item is required for every lesson. Check the exact edition, access conditions and reuse licence before adopting a source.</p>
    {managed.length > 0 && <><h3>Instructor-published course materials</h3><div className="resource-list">{managed.map(item => <article className="resource-card" key={item.id}><div className="resource-icon">↗</div><div className="resource-info"><div className="resource-meta">{item.kind} · {item.access}</div><h3>{item.title}</h3><p>{item.description}</p>{item.note && <p>{item.note}</p>}<a href={item.url} target="_blank" rel="noopener noreferrer">Open course resource ↗</a></div></article>)}</div></>}
    <div className="resource-list">{selected.map(item => <article className="resource-card" key={item.id}>
      <div className="resource-icon">↗</div><div className="resource-info">
        <div className="resource-meta">{item.type} · {item.access}</div><h3>{item.title}</h3>
        <p className="resource-cost"><strong>Price/access:</strong> {item.cost}</p><p>{item.note}</p>
        <a href={item.url} target="_blank" rel="noopener noreferrer">Open provider ↗</a>
      </div>
    </article>)}</div>
    <button className="secondary" onClick={onBrowse}>Browse and filter the full resource library →</button>
  </section>;
}

import React from 'react';

const stages = [
 ['Notice a problem','Observe a real need in a community, workplace, industry or research field.'],
 ['Investigate','Review evidence, speak to stakeholders ethically and define the problem precisely.'],
 ['Design a response','Compare approaches, identify constraints, assess risk and plan the work.'],
 ['Build or produce','Create a prototype, service, analysis, performance, policy proposal, design or research output.'],
 ['Test and improve','Collect appropriate evidence, evaluate results and revise the work.'],
 ['Demonstrate value','Explain who benefits, what it costs, how it is maintained and what competence the work demonstrates.']
];
const examples = [
 ['Computing','A tested application, data dashboard, accessible website, software service or authorised defensive security project.'],
 ['Science and engineering','A sensor prototype, materials investigation, energy model, design, experiment or reproducible analysis.'],
 ['Agriculture','A soil-health assessment, irrigation plan, crop trial, post-harvest process or small agribusiness feasibility study.'],
 ['Languages and humanities','A translation/localisation portfolio, edited publication, archival research, cultural project or professional communication service.'],
 ['Social sciences','A policy brief, ethical survey analysis, community needs assessment or programme evaluation.'],
 ['Business','A market validation study, financial model, operations improvement plan or responsible enterprise proposal.']
];

export default function InnovationHub() {
 return <div className="innovation-hub">
  <header className="programme-heading"><div className="eyebrow">NOVA · KNOWLEDGE TO LIVELIHOOD</div><h1>Projects, innovation and enterprise</h1><p>Education should prepare learners not only to apply for jobs, but also to identify problems, create useful solutions, build portfolios, contribute to communities and develop responsible livelihoods.</p></header>
  <section className="innovation-principle"><b>Every programme must lead to demonstrated capability.</b><p>Students should produce meaningful work throughout their studies, not wait until graduation to discover whether they can apply what they have learned.</p></section>
  <section className="practical-steps"><div className="eyebrow">THE STUDENT INNOVATION CYCLE</div><div className="innovation-stage-list">{stages.map(([title,detail],i)=><article key={title}><span>{i+1}</span><div><b>{title}</b><p>{detail}</p></div></article>)}</div></section>
  <section className="practical-area-list"><div className="programme-section-title"><div><div className="eyebrow">DISCIPLINE-BASED OUTPUTS</div><h2>What students can create</h2></div></div>{examples.map(([name,detail])=><article className="practical-area" key={name}><h3>{name}</h3><p>{detail}</p></article>)}</section>
  <aside className="programme-integrity-note"><b>Responsible livelihood principle</b><p>Nova can teach business planning, customer discovery, pricing, project delivery, communication, financial literacy and professional ethics. It cannot guarantee employment, income, clients, investment or commercial success. Regulated services and protected professional titles require the relevant local qualifications and permissions.</p></aside>
 </div>;
}

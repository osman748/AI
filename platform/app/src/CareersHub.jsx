import React from 'react';

const careerRoutes=[
 ['Employment','Translate programme outcomes into role-specific skills, build a CV and portfolio, prepare for interviews and evaluate job descriptions.'],
 ['Freelance and professional services','Define a responsible scope, demonstrate competence, price work transparently, protect client data and comply with local professional rules.'],
 ['Entrepreneurship and cooperatives','Validate a real need, test demand, calculate costs, design a sustainable model and understand local registration and tax obligations.'],
 ['Research and further study','Prepare research proposals, publications, scholarship applications and postgraduate study plans with verified eligibility.'],
 ['Community and public value','Apply skills to public-interest projects, local services, education, agriculture, accessibility and community problem-solving.']
];
const disciplines=[
 ['Computing','Software development, data analysis, cybersecurity, digital forensics, AI evaluation and technical support.'],
 ['Science and engineering','Laboratory/data support within competence, design analysis, instrumentation, modelling and technical operations.'],
 ['Agriculture and food systems','Farm planning, soil/water data, crop systems, post-harvest processes, value chains and agribusiness.'],
 ['Languages and humanities','Translation/localisation, editing, teaching support, research, cultural projects and professional communication.'],
 ['Social sciences and business','Research assistance, monitoring and evaluation, policy analysis, finance, operations, marketing and enterprise.']
];
export default function CareersHub(){
 return <div className="careers-hub">
  <header className="programme-heading"><div className="eyebrow">NOVA · CAREER AND LIVELIHOOD DEVELOPMENT</div><h1>Careers, enterprise and professional pathways</h1><p>Nova should help students convert knowledge into demonstrable capability, useful work and responsible economic participation. Employment is one route—not the only route—and no outcome is guaranteed.</p></header>
  <section className="innovation-principle"><b>Build evidence before you need a job.</b><p>Every learner should leave each stage with practical work, a portfolio, clear explanations of what they can do and evidence of how they solved a problem.</p></section>
  <section className="practical-area-list"><div className="programme-section-title"><div><div className="eyebrow">POSSIBLE PATHWAYS</div><h2>Ways to use your education</h2></div></div>{careerRoutes.map(([name,detail])=><article className="practical-area" key={name}><h3>{name}</h3><p>{detail}</p></article>)}</section>
  <section className="practical-area-list"><div className="programme-section-title"><div><div className="eyebrow">DISCIPLINE TO WORK</div><h2>Where capabilities can be applied</h2></div></div>{disciplines.map(([name,detail])=><article className="practical-area" key={name}><h3>{name}</h3><p>{detail}</p></article>)}</section>
  <aside className="programme-integrity-note"><b>Professional boundaries</b><p>Nova must distinguish educational portfolio work from licensed or regulated practice. Students must not present themselves as qualified engineers, clinicians, pilots, lawyers, veterinarians or other regulated professionals without the required recognised qualifications and authorisations. Career guidance must be locally relevant and based on current, verified opportunities.</p></aside>
 </div>;
}

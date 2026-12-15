import React from 'react';

const roles=[
 ['Academic and research mentors','Support research questions, literature appraisal, methods, reproducibility and capstone planning.'],
 ['Professional and technical mentors','Offer bounded guidance on real-world practice, portfolios, standards and professional communication.'],
 ['Language and cultural mentors','Support conversation, localisation, intercultural communication and professional language use.'],
 ['Enterprise mentors','Help learners test ideas, understand costs, validate demand and build responsible business models.'],
 ['Community and alumni volunteers','Share experience, local knowledge, opportunities and educational pathways through verified organisations.']
];
export default function MentorshipHub(){
 return <div className="mentorship-hub">
  <header className="programme-heading"><div className="eyebrow">NOVA COMMUNITY · MENTORS AND ALUMNI</div><h1>Mentors and alumni network</h1><p>Connect learning with experience. Nova is preparing a supervised mentoring network with qualified professionals, partner-institution alumni, community practitioners and—when Nova has graduates—its own alumni.</p></header>
  <section className="practical-status"><div><span className="status-pulse"/><b>Network design prepared · recruitment and vetting pending</b></div><p>Nova does not yet have a graduating alumni cohort. External university graduates must be identified accurately as alumni of their own institutions, not as Nova alumni. No mentor or alumni appointment is currently claimed.</p></section>
  <section className="practical-area-list"><div className="programme-section-title"><div><div className="eyebrow">WAYS TO CONTRIBUTE</div><h2>Mentoring roles</h2></div></div>{roles.map(([name,detail])=><article className="practical-area" key={name}><h3>{name}</h3><p>{detail}</p></article>)}</section>
  <aside className="programme-integrity-note"><b>Learner protection</b><p>Mentors must be identity- and scope-verified, reference-checked where appropriate, conflict-screened and trained in safeguarding, privacy and accessibility. No mentor may solicit money, gifts, passwords, private images or secrecy from learners, guarantee employment or scholarships, or act outside their competence. Matching and personal-data sharing require learner consent.</p></aside>
 </div>;
}

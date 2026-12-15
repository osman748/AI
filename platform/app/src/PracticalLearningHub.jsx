import React from 'react';

const areas = [
 ['Computing & Digital Technologies','Interactive programming, algorithms, databases and systems labs; specialist hardware, FPGA and authorised forensic work may require a supervised host.','Computing laboratories, electronics labs, approved cyber ranges and specialist digital-forensics facilities.'],
 ['Mathematical Sciences','Proofs, computational notebooks, statistics, modelling and optimisation; most activities can be completed remotely with reproducible tools.','University computing labs, data laboratories and supervised modelling clinics.'],
 ['Physics','Theory and simulation support preparation; measurement, optics, circuits, instrumentation and experimental uncertainty require equipment for authentic experiments.','Physics teaching laboratories and instrumentation facilities.'],
 ['Engineering & Applied Technology','CAD/CAE and design calculations can be remote; fabrication, machining, materials tests, surveying and equipment operation require supervised facilities.','Engineering workshops, technical universities, maker spaces and approved industry facilities.'],
 ['Chemistry','Theory, pre-lab risk work and data analysis can be remote; wet chemistry, synthesis, calibration and spectroscopy require a qualified laboratory.','Chemistry teaching laboratories and approved analytical laboratories.'],
 ['Biological Sciences & Agriculture','Bioinformatics and synthetic datasets can be remote; microscopy, wet lab, field sampling, crop trials and animal-related work require approved supervision.','Biology/biotechnology labs, farms, field stations and agricultural research institutes.'],
 ['Arts, Humanities & Languages','Digital research, translation and creative portfolios can be remote; archives, collections, language immersion and studio work benefit from host institutions.','Libraries, archives, museums, cultural organisations and language centres.'],
 ['Social Sciences','Research design and secondary-data analysis can be remote; human-participant research requires ethics approval and supervised field practice.','Research centres, policy institutes and approved fieldwork partners.'],
 ['Business & Management','Case analysis and business simulations can be remote; enterprise clinics, operations observation and incubation benefit from host partners.','Business schools, incubators, enterprise hubs and participating organisations.'],
 ['Aviation, Construction & Vocational Practice','Theory, CAD, simulation and safety preparation can be online; regulated maintenance, construction-site work and machine operation require approved practical facilities.','Licensed aviation training/maintenance organisations, technical universities, workshops and construction training centres.']
];

export default function PracticalLearningHub() {
 return <div className="practical-hub">
  <header className="programme-heading">
   <div className="eyebrow">NOVA CONNECTIVITY · PHYSICAL FACILITIES</div>
   <h1>Practical learning and local facilities</h1>
   <p>Nova's online classrooms prepare students for practice. Where a learning outcome requires equipment, field access, a workshop, laboratory, archive or supervised environment, Nova intends to connect learners to suitable host institutions near them.</p>
  </header>
  <section className="practical-status">
   <div><span className="status-pulse"/> <b>Partner network development underway</b></div>
   <p>On 15 December 2026, Nova sent eleven department-specific collaboration enquiries to KNUST and the University of Ghana. These are invitations to discuss access, not confirmed partnerships or available placements. No facility access is currently promised.</p>
  </section>
  <section className="practical-outreach">
   <div className="eyebrow">INITIAL GHANA OUTREACH</div>
   <h2>Institutions invited to discuss practical access</h2>
   <div className="practical-outreach-grid">
    <article><span>Invited · awaiting response</span><h3>Kwame Nkrumah University of Science and Technology (KNUST)</h3><p>Kumasi, Ashanti Region, Ghana</p><small>Eight departmental contacts: Physics; Chemistry; Theoretical and Applied Biology; Biochemistry & Biotechnology; Civil and Geo Engineering; Electrical and Computer Engineering; Mechanical Engineering; Chemical Engineering.</small></article>
    <article><span>Invited · awaiting response</span><h3>University of Ghana</h3><p>Legon, Accra, Greater Accra Region, Ghana</p><small>Three units: School of Arts; School of Social Sciences; University of Ghana Business School.</small></article>
   </div>
   <p className="practical-outreach-note">These are enquiry recipients, not confirmed partners. No placement, free access, capacity or timetable is available until an authorised institution agrees in writing.</p>
  </section>
  <section className="practical-steps">
   <div className="eyebrow">HOW THE MODEL WORKS</div>
   <div className="practical-step-grid">
    {['Prepare online','Find a verified local host','Complete safety and eligibility checks','Attend supervised practicals','Submit evidence and receive feedback'].map((step,i)=><div className="practical-step" key={step}><span>{i+1}</span><b>{step}</b></div>)}
   </div>
  </section>
  <section className="practical-area-list">
   <div className="programme-section-title"><div><div className="eyebrow">FACILITY REQUIREMENTS BY SCHOOL</div><h2>What must happen in person?</h2></div></div>
   {areas.map(([name,online,facility])=><article className="practical-area" key={name}><div><h3>{name}</h3><p>{online}</p></div><div className="practical-host"><b>Potential host facilities</b><p>{facility}</p></div></article>)}
  </section>
  <aside className="programme-integrity-note"><b>Safety and academic integrity</b><p>Simulations are not physical experiments. A host lead is not a partner, an invitation is not acceptance, and an expression of interest is not an agreement. No student will be referred to a host until its identity, facility, supervision, safety, accessibility, capacity, costs and written terms have been checked. Clinical, aviation, hazardous, construction and regulated activities require the relevant approvals and qualified supervision.</p></aside>
 </div>;
}

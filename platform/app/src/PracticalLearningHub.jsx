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
   <p>Nova's online classrooms prepare students for practice. Students should be matched to verified facilities near where they live, in their own country or region, rather than being expected to travel to Ghana or another central campus.</p>
  </header>
  <section className="practical-status">
   <div><span className="status-pulse"/> <b>Partner network development underway</b></div>
   <p>Nova has begun local outreach in Ghana and sent seven additional enquiries to international networks that can help identify facilities in multiple countries. All are invitations to discuss referrals, not confirmed partnerships or available placements. No facility access is currently promised.</p>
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
  <section className="practical-outreach">
   <div className="eyebrow">GLOBAL NETWORK OUTREACH · 15 DECEMBER 2026</div>
   <h2>Building practical access across countries</h2>
   <p className="practical-outreach-note">Seventeen international enquiries have been sent across global networks and regional institutions. These organisations are being asked to refer Nova to local facilities and regional coordinators. None is currently a confirmed Nova partner.</p>
   <div className="practical-outreach-grid">
    <article><span>Enquiry sent · awaiting response</span><h3>Fab Foundation</h3><p>International Fab Lab community</p><small>Local prototyping, electronics, digital fabrication and makerspaces. <a href="https://www.fablabs.io/labs" target="_blank" rel="noreferrer">Find Fab Labs</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>WorldSkills International</h3><p>National and regional vocational education network</p><small>Technical colleges, vocational training and industry-linked skills centres. <a href="https://worldskills.org/members" target="_blank" rel="noreferrer">Member countries and regions</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>The Open University · OpenSTEM Labs</h3><p>United Kingdom · remote laboratory network</p><small>Remote experimental learning using online laboratories and equipment. <a href="https://stem.open.ac.uk/study/openstem-labs" target="_blank" rel="noreferrer">Explore OpenSTEM Labs</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>CGIAR</h3><p>Global agricultural research partnership</p><small>Research centres, agricultural field sites and regional partners. <a href="https://cgiar.org/research/research-centers" target="_blank" rel="noreferrer">Explore research centres</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>International Astronomical Union</h3><p>International astronomy outreach network</p><small>Local astronomy outreach, observatories and national offices. <a href="https://iau.org/public/oao" target="_blank" rel="noreferrer">Office for Astronomy Outreach</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>EPICS in IEEE</h3><p>International engineering community projects</p><small>Local IEEE Sections, student branches and community engineering projects. <a href="https://epics.ieee.org/partnerships" target="_blank" rel="noreferrer">Partnership information</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>ASME Engineering Education & Outreach</h3><p>International mechanical engineering community</p><small>Mechanical engineering student sections, local workshops and practical learning. <a href="https://sections.asme.org/student-sections" target="_blank" rel="noreferrer">Student sections</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>UNESCO-UNEVOC</h3><p>Global technical and vocational education network</p><small>National TVET centres and regional focal points. <a href="https://connect.unevoc.unesco.org/home/Explore+the+UNEVOC+Network/lang=en" target="_blank" rel="noreferrer">Explore UNEVOC centres</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>EURASHE</h3><p>Europe · applied higher education network</p><small>Universities of applied sciences, polytechnics and university colleges. <a href="https://eurashe.eu/members-directory" target="_blank" rel="noreferrer">Member directory</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>Polytechnics Canada</h3><p>Canada · applied research and polytechnic network</p><small>Publicly supported polytechnics and applied-research facilities. <a href="https://polytechnicscanada.ca/polytechnic-education/our-members/" target="_blank" rel="noreferrer">Member institutions</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>SENAI CIMATEC</h3><p>Brazil · engineering and applied research</p><small>Advanced manufacturing, engineering and technology laboratories. <a href="https://www.universidadesenaicimatec.edu.br/en/international-cooperation/" target="_blank" rel="noreferrer">International cooperation</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>TAFE Queensland</h3><p>Australia · vocational and technical training</p><small>Engineering, welding, machining, laboratory and trade facilities. <a href="https://tafeqld.edu.au/study-with-us/our-facilities/trade-facilities" target="_blank" rel="noreferrer">Trade facilities</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>Queensborough Community College</h3><p>United States · Engineering Technology</p><small>Engineering technology teaching laboratories, including electronics and semiconductor-related facilities. <a href="https://www.qcc.cuny.edu/engtech/ET_Data/Facilities.html" target="_blank" rel="noreferrer">Department facilities</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>IIT Madras · Centre for Innovation referral</h3><p>India · maker-space and student innovation</p><small>Prototyping, robotics, electronics and engineering design. <a href="https://cfi.iitm.ac.in/" target="_blank" rel="noreferrer">Centre for Innovation</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>NUS Nanoscience Initiative</h3><p>Singapore · nanoscience and materials</p><small>Nanoscience and nanotechnology laboratories; external access is subject to approval. <a href="https://nusnni.nus.edu.sg/contactus" target="_blank" rel="noreferrer">Laboratory contact</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>Nanyang Technological University</h3><p>Singapore · engineering and global partnerships</p><small>College of Engineering, teaching labs and research partners. <a href="https://www.ntu.edu.sg/engineering" target="_blank" rel="noreferrer">College of Engineering</a></small></article>
    <article><span>Enquiry sent · awaiting response</span><h3>CSIR India</h3><p>India · national research laboratories</p><small>Research institutes and science/engineering facilities. <a href="https://csir.res.in/en/csir-laboratoriesinstitutes-contacts-details" target="_blank" rel="noreferrer">Laboratory directory</a></small></article>
   </div>
  </section>
  <section className="practical-steps">
   <div className="eyebrow">A STUDENT'S LOCAL PRACTICAL ROUTE</div>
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

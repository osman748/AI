import React from 'react';

const aid=[
 ['Connectivity and data','Help with learning data costs where a funded programme is available.'],
 ['Device and repair support','Laptop loans, repairs and assistive technology to remove digital-access barriers.'],
 ['Practical access','Travel, accommodation, approved laboratory/workshop materials and PPE for confirmed placements.'],
 ['Accessibility support','Captions, sign-language access, accessible formats and approved accommodations.'],
 ['Learning resources','Books, learning materials and legally licensed software not otherwise available at no cost.'],
 ['Research and innovation','Small, supervised project and research-material grants after academic and financial approval.']
];
export default function StudentAidHub(){
 return <div className="student-aid-hub">
  <header className="programme-heading"><div className="eyebrow">NOVA · EQUITY OF ACCESS</div><h1>Scholarships and student access support</h1><p>Nova's learning access is intended to remain tuition-free. Financial aid should remove barriers to participation—not create tuition charges or promise support before funding is secured.</p></header>
  <section className="practical-status"><div><span className="status-pulse"/> <b>No scholarship applications are currently open</b></div><p>No scholarship fund or grant award is confirmed. Nova is preparing eligibility, selection, privacy, conflict-of-interest and disbursement controls before accepting applications or making awards.</p></section>
  <section className="practical-area-list"><div className="programme-section-title"><div><div className="eyebrow">PROPOSED ACCESS-AID CATEGORIES</div><h2>What support may cover</h2></div></div>{aid.map(([name,detail])=><article className="practical-area" key={name}><h3>{name}</h3><p>{detail}</p></article>)}</section>
  <aside className="programme-integrity-note"><b>Fair selection and privacy</b><p>Future awards will use published criteria, independent review, conflict declarations, dual authorisation and an appeal route. Financial and disability information will be minimised and protected. No applicant should send identity documents, bank details or sensitive records until a secure application channel and a funded award round are formally announced.</p></aside>
 </div>;
}

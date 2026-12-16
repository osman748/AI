import React, { useMemo, useState } from 'react';

const schoolDescriptions = {
 'Computer Science': 'A sequenced pathway in computing, software engineering, systems, data, AI, security and research. Students progress from mathematical and programming foundations to specialist studios and a capstone.',
 'Computer Science & Software Engineering': 'A sequenced pathway in computing, software engineering, systems, data, AI, security and research. Students progress from mathematical and programming foundations to specialist studios and a capstone.',
 'Mathematical Sciences': 'Build mathematical reasoning from foundations through proof, analysis, modelling, statistics, computation and advanced applications.',
 'Physics': 'Develop physical reasoning, mathematical modelling, experimental method, measurement, uncertainty and applications across modern physics.',
 'Engineering': 'Connect mathematics and science to design, analysis, testing, safety, manufacturing, systems and supervised practical experience.',
 'Chemistry': 'Progress through chemical principles, quantitative analysis, reaction mechanisms, materials, laboratory reasoning and safe experimental practice.',
 'Biological Sciences': 'Study living systems from molecular and cellular foundations through organisms, ecology, biotechnology, data and research.',
 'Arts & Humanities': 'Develop close reading, historical and cultural interpretation, language, argument, creative practice and evidence-based research.',
 'Social Sciences': 'Study people, institutions and societies through theory, research design, qualitative and quantitative methods, policy and evaluation.',
 'Business & Management': 'Build capability in accounting, economics, finance, marketing, operations, strategy, governance, analytics and enterprise.',
 'Bible Studies': 'Study biblical texts, languages, historical settings, literary forms, textual transmission, interpretation, theology and global reception with academic rigour and respect for differing beliefs.'
};
const yearOrder = value => Number(String(value || '').match(/\d+/)?.[0] || 99);

export default function SchoolProgrammeView({ courses = [], done = {}, enrolled = [], onOpenCourse, onEnroll }) {
 const schools = useMemo(() => [...new Set(courses.map(c => c.discipline || 'Computer Science'))].sort((a,b) => a.localeCompare(b)), [courses]);
 const [school, setSchool] = useState('');
 const activeSchool = schools.includes(school) ? school : (schools[0] || '');
 const programmeCourses = useMemo(() => courses.filter(c => (c.discipline || 'Computer Science') === activeSchool).sort((a,b) => yearOrder(a.year)-yearOrder(b.year)), [courses, activeSchool]);
 const lessonCount = programmeCourses.reduce((n,c)=>n+(c.lessons?.length || 0),0);
 const completed = programmeCourses.reduce((n,c)=>n+(c.lessons || []).filter((_,i)=>done[c.id+'-'+i]).length,0);
 const progress = lessonCount ? Math.round(completed/lessonCount*100) : 0;
 return <div className="programme-view">
  <header className="programme-heading">
   <div className="eyebrow">NOVA SCHOOLS · ACADEMIC JOURNEY</div>
   <h1>Schools and programmes</h1>
   <p>Choose a school to see its academic progression. Each year is a stage in a connected programme; open a course to enter its classroom, follow the daily teaching plan and complete its assessments.</p>
  </header>
  <section className="programme-school-picker">
   <label htmlFor="school-select">School / discipline</label>
   <select id="school-select" value={activeSchool} onChange={e=>setSchool(e.target.value)}>
    {schools.map(name=><option key={name} value={name}>{name}</option>)}
   </select>
   <div className="programme-school-summary">
    <h2>{activeSchool || 'Programmes are loading'}</h2>
    <p>{schoolDescriptions[activeSchool] || 'A structured academic pathway. Review each year, its prerequisites and course-level outcomes before progressing.'}</p>
    <div className="programme-metrics"><span><b>{programmeCourses.length}</b> year-level courses</span><span><b>{lessonCount}</b> lesson entries</span><span><b>{progress}%</b> recorded progress</span></div>
   </div>
  </section>
  <section className="programme-progression" aria-label="Programme year progression">
   <div className="programme-section-title"><div><div className="eyebrow">YOUR ACADEMIC SEQUENCE</div><h2>Progression map</h2></div><span>{programmeCourses.length} stages shown</span></div>
   {programmeCourses.length ? <ol className="programme-year-list">
    {programmeCourses.map((course,index)=>{
     const total=course.lessons?.length || 0;
     const finished=(course.lessons || []).filter((_,i)=>done[course.id+'-'+i]).length;
     const pct=total?Math.round(finished/total*100):0;
     const isEnrolled=enrolled.includes(course.id);
     return <li className="programme-year" key={course.id}>
      <div className="programme-year-marker"><span>{yearOrder(course.year)}</span></div>
      <article className="programme-year-card">
       <div className="programme-year-top"><span className="programme-stage">{course.year || 'Programme stage '+(index+1)}</span><span className="programme-course-count">{total} daily lessons</span></div>
       <h3>{course.title}</h3>
       <p>{course.desc}</p>
       {course.topics?.length>0&&<div className="programme-topics">{course.topics.slice(0,5).map(topic=><span key={topic}>{topic}</span>)}</div>}
       <div className="programme-progress-line"><div><span>{finished} of {total} lessons completed</span><b>{pct}%</b></div><i><span style={{width:pct+'%'}}/></i></div>
       <div className="programme-actions">
        <button className="primary" onClick={()=>onOpenCourse?.(course.id)}>{isEnrolled?'Continue classroom':'View classroom'} <span>→</span></button>
        {!isEnrolled&&<button className="secondary" onClick={()=>onEnroll?.(course.id)}>Enrol in this stage</button>}
       </div>
      </article>
     </li>;
    })}
   </ol> : <div className="programme-empty">Programme information is being retrieved. Please refresh when the learning service is available.</div>}
  </section>
  <section className="programme-proposals" aria-label="Proposed academic pathways">
   <div className="programme-section-title"><div><div className="eyebrow">EXPANSION IN DEVELOPMENT</div><h2>Additional academic pathways</h2></div><span>Not yet published</span></div>
   <article className="programme-proposal"><div><span className="programme-stage">New school proposal</span><h3>Agriculture and Food Systems</h3><p>A seven-year, 140-session curriculum blueprint covering crop science, soil health, livestock, agricultural engineering, food systems, agribusiness, climate resilience and applied research.</p></div><span className="proposal-status">Blueprint prepared · full lessons and review pending</span></article>
   <article className="programme-proposal"><div><span className="programme-stage">New school proposal</span><h3>Bible Studies</h3><p>A seven-year, 140-session academic programme covering biblical literacy, the Hebrew Bible / Old Testament, New Testament, biblical languages and textual criticism, hermeneutics and theology, global reception and church history, public ethics and a supervised research capstone. The programme distinguishes textual evidence, historical claims, theological interpretation and matters of faith.</p></div><span className="proposal-status">Blueprint prepared · complete lesson packs, qualified review and approval pending</span></article>
   <article className="programme-proposal"><div><span className="programme-stage">Advanced cross-faculty specialisations</span><h3>Quantum science · Semiconductor and chip design · Aerospace and aerodynamics · Construction and infrastructure</h3><p>Twenty-session specialist course blueprints connect Physics, Engineering and Computer Science. Physical hardware, cleanroom, workshop, wind-tunnel, construction-site and aviation practicals require verified host facilities.</p></div><span className="proposal-status">Blueprints prepared · academic integration and review pending</span></article>
  </section>
  <aside className="programme-integrity-note">
   <b>Academic status</b>
   <p>Published course availability and automated checks do not, by themselves, establish external academic approval, accreditation, professional recognition or completion of every practical requirement. Nova records independent human review and partner-facility approval separately.</p>
  </aside>
 </div>;
}

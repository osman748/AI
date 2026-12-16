import React, { useEffect, useMemo, useState } from 'react';
import HelpButton from './HelpButton.jsx';
import LessonBody from './LessonBody.jsx';
import PythonLab from './PythonLab.jsx';
import LessonEvidence from './LessonEvidence.jsx';
import LessonAssessment from './LessonAssessment.jsx';
import EvidenceReview from './EvidenceReview.jsx';
import BooleanLogicLab from './BooleanLogicLab.jsx';
import MathWorkspace from './MathWorkspace.jsx';
import PhysicsWorkspace from './PhysicsWorkspace.jsx';
import AlgorithmLab from './AlgorithmLab.jsx';
import OSSchedulerLab from './OSSchedulerLab.jsx';
import CompilerLab from './CompilerLab.jsx';
import MLLab from './MLLab.jsx';
import SQLLab from './SQLLab.jsx';
import TCPLab from './TCPLab.jsx';
import RaftLab from './RaftLab.jsx';
import MMULab from './MMULab.jsx';
import TFIDFLab from './TFIDFLab.jsx';
import DFALab from './DFALab.jsx';
import PythonConsole from './PythonConsole.jsx';
import SequenceAlignmentLab from './SequenceAlignmentLab.jsx';
import RegisterLab from './RegisterLab.jsx';
import ThreatModelLab from './ThreatModelLab.jsx';
import GraphicsTransformLab from './GraphicsTransformLab.jsx';
import ResourceLibrary from './ResourceLibrary.jsx';
import CourseResources from './CourseResources.jsx';
import CourseResourceManager from './CourseResourceManager.jsx';
import Forum from './Forum.jsx';
import CourseInstructorAssignments from './CourseInstructorAssignments.jsx';
import EnrollmentManagement from './EnrollmentManagement.jsx';
import Admissions from './Admissions.jsx';
import AdmissionAppeals from './AdmissionAppeals.jsx';
import CourseReadiness from './CourseReadiness.jsx';
import AcademicRecord from './AcademicRecord.jsx';
import SupportCentre from './SupportCentre.jsx';
import AdminSupportQueue from './AdminSupportQueue.jsx';
import OnboardingWizard from './OnboardingWizard.jsx';
import ModerationQueue from './ModerationQueue.jsx';
import PronunciationPractice from './PronunciationPractice.jsx';
import SchoolProgrammeView from './SchoolProgrammeView.jsx';
import PracticalLearningHub from './PracticalLearningHub.jsx';
import InnovationHub from './InnovationHub.jsx';
import AccessibilityPreferences from './AccessibilityPreferences.jsx';
import CareersHub from './CareersHub.jsx';
import MentorshipHub from './MentorshipHub.jsx';
import StudentAidHub from './StudentAidHub.jsx';

const initialCourses = [
 {id:'y1',year:'Year 1',title:'Programming Foundations',tag:'Foundations',desc:'Python, discrete mathematics, calculus, logic and computer architecture.',topics:['Python programming','Discrete mathematics','Calculus for computing','Boolean logic','Computer architecture'],lessons:[['Python environment and first program','Set up a Python environment, run a script and explain the edit-run-debug cycle.'],['Values, expressions and types','Work with numbers, strings, booleans and expressions.'],['Control flow and functions','Use conditions, loops, parameters and return values.'],['Data structures and testing','Explore lists, dictionaries, sets and introductory tests.'],['Logic and computer systems','Connect Boolean reasoning to digital logic and computer architecture.']]},
 {id:'y2',year:'Year 2',title:'Programming and Data Structures',tag:'Core engineering',desc:'Java, C, object-oriented programming, algorithms, memory and databases.',topics:['Java and the JVM','C and memory management','Object-oriented design','Algorithms and data structures','Relational databases'],lessons:[['JVM and program execution','Trace source code through compilation, bytecode and runtime execution.'],['Objects and dynamic dispatch','Model behaviour with classes, interfaces and composition.'],['Algorithm analysis','Compare time and space complexity using worked examples.'],['C pointers and memory','Study addresses, allocation, ownership risks and debugging.'],['Relational data and transactions','Design a schema and explain atomicity, consistency, isolation and durability.']]},
 {id:'y3',year:'Year 3',title:'Operating Systems, Deep Networks & Distributed Fabrics',tag:'Systems',desc:'Kernel boundaries, scheduling, sockets, information retrieval, Go concurrency and Raft.',topics:['OS internals and MMU','Scheduling and deadlocks','TCP sockets and Wireshark','Information retrieval and TF-IDF','Go concurrency and Raft'],lessons:[['Kernel and user-space boundaries','Explain privilege boundaries and system calls.'],['Scheduling and deadlock analysis','Compare schedulers and apply the Bankers Algorithm to a safe-state example.'],['Sockets and TCP','Trace a connection and interpret sequence and acknowledgement numbers.'],['Inverted indexes and TF-IDF','Build a small document index and calculate a term score.'],['Distributed consensus','Explain leader election and log replication in Raft.']]},
 {id:'y4',year:'Year 4',title:'Computation and Language Engineering',tag:'Advanced theory',desc:'Theory of computation, compilers, Rust, TypeScript and CUDA.',topics:['Automata and computability','Compiler construction','Rust systems programming','TypeScript','GPU computing with CUDA'],lessons:[['Automata and formal languages','Represent a regular language with a finite automaton.'],['Compiler pipeline','Trace lexical analysis, parsing and code generation.'],['Rust ownership','Use ownership and borrowing to reason about memory safety.']]},
 {id:'y5',year:'Year 5',title:'Application and Cloud Engineering',tag:'Production systems',desc:'Backend engineering, React, Next.js, containers, orchestration and event streaming.',topics:['Backend services','React and Next.js','APIs and identity','Docker and Kubernetes','Kafka and observability'],lessons:[['Service boundaries and APIs','Design a small service contract.'],['Frontend application architecture','Separate components, state and data access.'],['Containers and deployment','Explain images, containers and orchestration.']]},
 {id:'y6',year:'Year 6',title:'Advanced Systems, AI and Security',tag:'Specialist foundations',desc:'Systems programming, machine learning, LLM engineering, cybersecurity and distributed systems.',topics:['Systems programming','Machine learning','LLM engineering and RAG','Cybersecurity','Distributed systems'],lessons:[['Reproducible ML workflow','Define data splits, baselines and evaluation metrics.'],['Transformer and LLM foundations','Describe tokenisation, attention and model limitations.'],['Threat modelling','Identify assets, trust boundaries, threats and mitigations.']]},
 {id:'y7',year:'Year 7',title:'Specialisation and Research',tag:'Capstone',desc:'Cloud engineering, bioinformatics, enterprise databases, security, embedded systems, graphics and capstone research.',topics:['Cloud and database specialisation','Bioinformatics','Security or embedded systems or graphics','Industry residency','Capstone research'],lessons:[['Choose a specialisation','Compare track scope, prerequisites and evidence of demand.'],['Research question and method','Turn a practical problem into a testable research question.'],['Capstone proposal','Define scope, ethics, evaluation and deliverables.']]}
];

const starterResources = [
 {id:1,title:'The Python Tutorial',kind:'Official documentation',course:'Year 1',url:'https://docs.python.org/3/tutorial/',access:'Free',note:'Primary documentation; useful alongside guided practice.'},
 {id:2,title:'Discrete Mathematics: An Open Introduction',kind:'Open textbook',course:'Year 1',url:'https://discrete.openmathbooks.org/',access:'Open',note:'Open textbook for foundational discrete mathematics.'},
 {id:3,title:'Operating Systems: Three Easy Pieces',kind:'Open textbook',course:'Year 3',url:'https://ostep.org/',access:'Free online',note:'Online text; print editions may be paid.'},
 {id:4,title:'MIT OpenCourseWare — Introduction to Algorithms',kind:'Course materials',course:'Year 2',url:'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',access:'Free',note:'Open course materials; check the syllabus for exact coverage.'},
 {id:5,title:'The Rust Programming Language',kind:'Official book',course:'Year 4',url:'https://doc.rust-lang.org/book/',access:'Free online',note:'Official online book.'},
 {id:6,title:'Hugging Face Course',kind:'Online course',course:'Year 6',url:'https://huggingface.co/learn',access:'Free materials',note:'Check individual course and service terms.'}
];

function readStore(key, fallback){try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch{return fallback}}
const courseSlugs={y1:'year-1-programming-foundations',y2:'year-2-programming-data-structures',y3:'year-3-operating-systems-networks',y4:'year-4-computation-language-engineering',y5:'year-5-application-cloud-engineering',y6:'year-6-advanced-systems-ai-security',y7:'year-7-specialisation-research'};
const courseIdsBySlug=Object.fromEntries(Object.entries(courseSlugs).map(([id,slug])=>[slug,id]));
function App(){
 const [page,setPage]=useState(()=>new URLSearchParams(window.location.search).get('view')==='classroom'?'course':'overview');
 const [role,setRole]=useState('learner');
 const [courses,setCourses]=useState(initialCourses);
 const [selected,setSelected]=useState('y1');
 const [done,setDone]=useState(()=>readStore('nova_done',{}));
 const [enrolled,setEnrolled]=useState(()=>readStore('nova_enrolled',['y1','y2','y3']));
 const [query,setQuery]=useState('');
 const [activeLesson,setActiveLesson]=useState(0);
 const [year7Track,setYear7Track]=useState('common');
 const [quizAnswer,setQuizAnswer]=useState('');
 const [quizResult,setQuizResult]=useState('');
 const [labPassed,setLabPassed]=useState(false);
 const [assignment,setAssignment]=useState(()=>readStore('nova_assignment',''));
 const [submitted,setSubmitted]=useState(false);
 const [notice,setNotice]=useState('Demo workspace — progress and submissions are stored in this browser only.');
 const apiBase=(import.meta.env.VITE_NOVA_API_URL||'http://localhost:4000').replace(/\/$/,'');
 const [account,setAccount]=useState(()=>readStore('nova_user',null));
 const [authMode,setAuthMode]=useState('login');
 const [authForm,setAuthForm]=useState({name:'',email:'',password:''});
 const [authError,setAuthError]=useState('');
 const [authBusy,setAuthBusy]=useState(false);
 const [resetToken,setResetToken]=useState(()=>new URLSearchParams(window.location.search).get('resetToken')||'');
 const [catalogueConnection,setCatalogueConnection]=useState('loading');
 const [courseDetailLoading,setCourseDetailLoading]=useState(false);
 const [courseDetailsLoaded,setCourseDetailsLoaded]=useState({});
 useEffect(()=>{
  let active=true,attempt=0,timer;
  const load=async()=>{
   try{
    const response=await fetch(apiBase+'/api/courses',{headers:{'cache-control':'no-cache'}});
    if(!response.ok)throw new Error('API returned '+response.status);
    const data=await response.json();
    if(!data?.courses?.length)throw new Error('Published programme list is empty');
    if(!active)return;
    setCourses(current=>{
     const existing=new Map(current.map(course=>[course.slug||courseSlugs[course.id],course]));
     const remote=data.courses.map(row=>{
      const slug=row.slug,prior=existing.get(slug);
      const lessonRows=(row.lessons||[]).map(lesson=>[lesson.title,lesson.summary,lesson.body||'',lesson.id]);
      return prior?{...prior,title:row.title,desc:row.description,discipline:row.discipline||prior.discipline||'Computer Science',slug,lessons:lessonRows.length?lessonRows:prior.lessons,topics:prior.topics?.length?prior.topics:lessonRows.map(lesson=>lesson[0])}:{id:courseIdsBySlug[slug]||slug,slug,year:'Year '+row.year,discipline:row.discipline||'Computer Science',title:row.title,tag:'Programme',desc:row.description,topics:lessonRows.map(lesson=>lesson[0]),lessons:lessonRows};
     });
     return remote.sort((x,y)=>Number(String(x.year).replace(/\D/g,''))-Number(String(y.year).replace(/\D/g,'')));
    });
    setCatalogueConnection('ready');
    return;
   }catch{
    attempt++;
    if(!active)return;
    if(attempt>=6){setCatalogueConnection('unavailable');return;}
    timer=setTimeout(load,Math.min(15000,1000*(2**(attempt-1))));
   }
  };
  load();
  return()=>{active=false;clearTimeout(timer);};
 },[]);
 useEffect(()=>{if(resetToken){setAuthMode('reset');setPage('account');}},[]);
 const [learnerDashboard,setLearnerDashboard]=useState({courseProgress:[],submissions:[],quizAttempts:[],evidence:[]});
 useEffect(()=>localStorage.setItem('nova_done',JSON.stringify(done)),[done]);
 useEffect(()=>{if(!account){setDone({});localStorage.removeItem('nova_done');}},[account]);
 useEffect(()=>localStorage.setItem('nova_enrolled',JSON.stringify(enrolled)),[enrolled]);
 useEffect(()=>localStorage.setItem('nova_assignment',JSON.stringify(assignment)),[assignment]);
 const syncLearnerData=async token=>{try{const headers={Authorization:'Bearer '+token};const [enrolRes,progressRes,dashboardRes]=await Promise.all([fetch(apiBase+'/api/me/courses',{headers}),fetch(apiBase+'/api/me/progress',{headers}),fetch(apiBase+'/api/me/dashboard',{headers})]);if(enrolRes.ok){const j=await enrolRes.json();setEnrolled((j.enrollments||[]).map(x=>courseIdsBySlug[x.course.slug]||x.course.slug));}if(progressRes.ok){const j=await progressRes.json();const next={};(j.progress||[]).forEach(x=>{const id=courseIdsBySlug[x.lesson.course.slug]||x.lesson.course.slug;if(id&&x.completed)next[id+'-'+(x.lesson.position-1)]=true;});setDone(next);}if(dashboardRes.ok){const dashboard=await dashboardRes.json();setLearnerDashboard({...dashboard,evidence:dashboard.evidence||[]});}}catch{}};
 useEffect(()=>{const token=localStorage.getItem('nova_token');if(!token)return;fetch(apiBase+'/api/auth/me',{headers:{Authorization:'Bearer '+token}}).then(async r=>{if(!r.ok)throw Error('Session expired');const j=await r.json();setAccount(j.user);setRole(j.user.role==='INSTRUCTOR'||j.user.role==='ADMIN'?'instructor':'learner');localStorage.setItem('nova_user',JSON.stringify(j.user));await syncLearnerData(token);if(j.user.role==='LEARNER'){try{const profileResponse=await fetch(apiBase+'/api/me/profile',{headers:{Authorization:'Bearer '+token}});if(profileResponse.ok){const profileData=await profileResponse.json();if(profileData.onboardingRequired)setPage('onboarding');}}catch{}}}).catch(()=>{localStorage.removeItem('nova_token');localStorage.removeItem('nova_user');setAccount(null);});},[]);
 const submitAuth=async()=>{setAuthBusy(true);setAuthError('');try{
  let path='/api/auth/login',body=authForm;
  if(authMode==='register')path='/api/auth/register';
  if(authMode==='forgot'){path='/api/auth/forgot-password';body={email:authForm.email};}
  if(authMode==='reset'){path='/api/auth/reset-password';body={token:resetToken,password:authForm.password};}
  const response=await fetch(apiBase+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const data=await response.json();if(!response.ok)throw Error(data.error||'Could not complete the account request.');
  if(data.verificationRequired){setAuthMode('login');setAuthError('Your account was created. Check your inbox for the Nova verification link before signing in.');return;}
  if(authMode==='forgot'){setAuthMode('login');setAuthError(data.message||'If the account exists, a reset link has been sent.');return;}
  if(authMode==='reset'){setAuthMode('login');setResetToken('');setAuthForm(p=>({...p,password:''}));setAuthError(data.message||'Password updated. Sign in with your new password.');return;}
  localStorage.setItem('nova_token',data.token);localStorage.setItem('nova_user',JSON.stringify(data.user));setAccount(data.user);setRole(data.user.role==='INSTRUCTOR'||data.user.role==='ADMIN'?'instructor':'learner');await syncLearnerData(data.token);let nextPage='course';if(data.user.role==='LEARNER'){try{const profileResponse=await fetch(apiBase+'/api/me/profile',{headers:{Authorization:'Bearer '+data.token}});if(profileResponse.ok){const profileData=await profileResponse.json();if(profileData.onboardingRequired)nextPage='onboarding';}}catch{}}setPage(nextPage);setNotice(nextPage==='onboarding'?'Welcome to Nova. Complete your optional learner setup to personalise your starting recommendations.':'Connected to your Nova account. Your classroom is ready.');
 }catch(e){setAuthError(e.message||'Authentication failed.');}finally{setAuthBusy(false);}};
 const signOut=()=>{localStorage.removeItem('nova_token');localStorage.removeItem('nova_user');setAccount(null);setRole('learner');setDone({});setEnrolled(['y1','y2','y3']);setNotice('Signed out. Personal account data is no longer shown.');};
 const course=courses.find(c=>c.id===selected)||courses[0];
 const completedCount=Object.values(done).filter(Boolean).length;
 const totalLessons=courses.reduce((n,c)=>n+c.lessons.length,0);
 const overall=Math.round(completedCount/totalLessons*100);
 const filtered=useMemo(()=>courses.filter(c=>(c.title+' '+c.year+' '+(c.discipline||'')+' '+c.desc+' '+c.topics.join(' ')).toLowerCase().includes(query.toLowerCase())),[courses,query]);
 const facultyGroups=useMemo(()=>{const groups=new Map();for(const item of filtered){const faculty=item.discipline||'Computer Science';if(!groups.has(faculty))groups.set(faculty,[]);groups.get(faculty).push(item);}return [...groups.entries()].sort((x,y)=>x[0].localeCompare(y[0]));},[filtered]);
 const courseDone=course.lessons.filter((_,i)=>done[course.id+'-'+i]).length;
 const activeLessonId=course.lessons[activeLesson]?.[3];
 const hasAcceptedEvidence=Boolean(account&&activeLessonId&&learnerDashboard.evidence.some(item=>item.lesson?.id===activeLessonId&&item.status==='ACCEPTED'));
 const isCSYear7=course.discipline==='Computer Science'&&course.year==='Year 7';
 const year7Tracks=[
  {id:'common',label:'Common research core',detail:'20 lessons — shared by every specialisation'},
  {id:'TRACK-A',label:'Cloud database and platform engineering',detail:'10 lessons — Oracle, cloud operations, resilience and infrastructure'},
  {id:'TRACK-B',label:'Bioinformatics and computational biology',detail:'10 lessons — sequence analysis, genomics and reproducible pipelines'},
  {id:'TRACK-C1',label:'Cybersecurity and reverse engineering',detail:'10 lessons — authorised security research and defensive analysis'},
  {id:'TRACK-C2',label:'Embedded systems and robotics',detail:'10 lessons — real-time systems, firmware and robotics'},
  {id:'TRACK-C3',label:'Graphics and GPU engineering',detail:'10 lessons — Vulkan, WebGPU and rendering systems'}
 ];
 const getYear7LessonIndices=track=>course.lessons.map((lesson,index)=>({lesson,index})).filter(({lesson})=>{if(!isCSYear7)return true;if(track==='common')return !lesson[0].startsWith('TRACK-');return lesson[0].startsWith(track+' ·')||lesson[0].startsWith(track+' ');}).map(x=>x.index);
 const visibleLessonIndices=isCSYear7?getYear7LessonIndices(year7Track):course.lessons.map((_,index)=>index);
 const visibleLessonPosition=visibleLessonIndices.indexOf(activeLesson);
 const changeYear7Track=track=>{setYear7Track(track);const indices=getYear7LessonIndices(track);setActiveLesson(indices[0]??0);setQuizResult('');setQuizAnswer('');setLabPassed(false);};
 const goCourse=id=>{setSelected(id);setActiveLesson(0);setYear7Track('common');setPage('course');setQuizResult('');setQuizAnswer('');setLabPassed(false);};
 useEffect(()=>{
  if(page!=='course'||catalogueConnection!=='ready')return;
  const target=courses.find(item=>item.id===selected),slug=target?.slug||courseSlugs[selected];
  if(!target||!slug||courseDetailsLoaded[selected])return;
  if(target.lessons?.length&&target.lessons.every(lesson=>Boolean(lesson[2]))){setCourseDetailsLoaded(current=>({...current,[selected]:true}));return;}
  let active=true;
  setCourseDetailLoading(true);
  fetch(apiBase+'/api/courses/'+encodeURIComponent(slug))
   .then(async response=>{const data=await response.json();if(!response.ok||!data.course)throw Error(data.error||'Course content is unavailable.');return data.course;})
   .then(detail=>{
    if(!active)return;
    const lessons=(detail.lessons||[]).map(lesson=>[lesson.title,lesson.summary,lesson.body||'',lesson.id]);
    setCourseDetailsLoaded(current=>({...current,[selected]:true}));
    if(lessons.length)setCourses(current=>current.map(item=>item.id===selected?{...item,lessons,resources:detail.resources||[],topics:item.topics?.length?item.topics:lessons.map(lesson=>lesson[0])}:item));
   })
   .catch(()=>{if(active)setNotice('The full lesson content could not be loaded. Check your connection and reopen the programme.');})
   .finally(()=>{if(active)setCourseDetailLoading(false);});
  return()=>{active=false;};
 },[page,catalogueConnection,selected,courses,courseDetailsLoaded]);
 const toggleDone=async(id,i)=>{const wasDone=!!done[id+'-'+i];const token=localStorage.getItem('nova_token');if(token&&!enrolled.includes(id)){setNotice('Enrol in this programme before recording study completion.');return;}setDone(prev=>({...prev,[id+'-'+i]:!wasDone}));if(token){const slug=courseSlugs[id]||courses.find(c=>c.id===id)?.slug;try{const r=await fetch(apiBase+'/api/courses/'+slug+'/lessons/'+(i+1)+'/complete',{method:wasDone?'DELETE':'POST',headers:{Authorization:'Bearer '+token}});if(!r.ok)throw Error();}catch{setDone(prev=>({...prev,[id+'-'+i]:wasDone}));setNotice('Could not sync lesson completion. Confirm enrolment and check your connection.');}}else{setNotice('Demo progress is stored in this browser. Sign in to sync it to your Nova account.');}};
 const enrollCourse=async id=>{const token=localStorage.getItem('nova_token');if(token){const slug=courseSlugs[id]||courses.find(c=>c.id===id)?.slug;if(!slug){setNotice('Programme identifier is unavailable.');return;}try{const r=await fetch(apiBase+'/api/courses/'+slug+'/enroll',{method:'POST',headers:{Authorization:'Bearer '+token}});if(!r.ok)throw Error();}catch{setNotice('Could not save enrolment to your account. Please sign in and try again.');return;}}setEnrolled(p=>p.includes(id)?p:[...p,id]);};
 const nav=[['course','Classroom','▣'],['overview','Overview','⌂'],['catalogue','Schools & programmes','▦'],['practical','Practical learning','⚒'],['innovation','Projects & portfolio','✦'],['careers','Careers & enterprise','↗'],['mentors','Mentors & alumni','♧'],['aid','Student aid','♡'],['accessibility','Accessibility','◉'], ['languages','Language centre','文'], ['my-learning','My learning','◷'],...(account?.role==='LEARNER'?[['records','Academic record','▤']]:[]),...(account?[['support','Support tickets','?']]:[]),['resources','Resource library','▤'],['community','Community forums','☷'],['research','Research centre','⌕'],['assessments','Assessments','✓'],['account','Account','♙'],...((role==='instructor'||account?.role==='ADMIN')?[['manage','Course management','⚙']]:[]),...(account?.role==='LEARNER'?[['admissions','Admissions','✉']]:[]),...(account?.role==='ADMIN'?[['admin','Admin console','◆']]:[])];
 return <div className="app-shell"><HelpButton apiBase={apiBase} account={account}/>
  <aside className="sidebar"><a className="brand" href="#" onClick={e=>{e.preventDefault();setPage('overview')}}><span className="brand-mark">N</span><span><b>nova</b><small>KNOWLEDGE COMMONS</small></span></a>
   <div className="workspace-label">WORKSPACE</div><nav>{nav.map(([id,label,icon])=><button key={id} className={'nav-item '+(page===id?'active':'')} onClick={()=>setPage(id)}><span>{icon}</span>{label}</button>)}</nav>
   <div className="sidebar-bottom"><div className="demo-chip"><i/> {account?'Authenticated account':'Demo environment'}</div><div className="profile"><div className="avatar">{account?.name?.slice(0,1)?.toUpperCase()||'N'}</div><div><b>{account?.name||'Nova Learner'}</b><small>{account?(account.role==='INSTRUCTOR'||account.role==='ADMIN'?'Instructor account':'Learner account'):(role==='learner'?'Learner demo preview':'Instructor demo preview')}</small></div></div></div>
  </aside>
  <main className="main-area"><header className="topbar"><div className="breadcrumb">Nova <span>/</span> {page==='course'?course.title:nav.find(n=>n[0]===page)?.[1]||'Learning space'}</div><div className="top-actions"><span className="status-dot">● {account?'Account connected':'Demo mode'}</span><select aria-label="Switch demo preview role" title={account?'Your account role is controlled by Nova administrators.':'Demo preview only; this does not grant server permissions.'} value={role} disabled={!!account} onChange={e=>{setRole(e.target.value);setPage('overview')}}><option value="learner">Learner demo</option><option value="instructor">Instructor demo</option></select><button className="secondary account-top-button" onClick={()=>setPage('account')}>{account?'My account':'Sign in'}</button><div className="avatar small-avatar">{account?.name?.slice(0,1)?.toUpperCase()||'N'}</div></div></header>
  <div className="content">
   {page==='onboarding'&&account?.role==='LEARNER'&&<OnboardingWizard apiBase={apiBase} account={account} onComplete={()=>{setPage('course');setNotice('Your learner profile is saved. Your Nova classroom is ready.');}}/>}
   {page==='overview'&&<><section className="welcome"><div><div className="eyebrow">OPEN LEARNING · RESEARCH · DISCOVERY</div><h1>Learn without limits.</h1><p>A guided place to build knowledge, practise skills and explore research across disciplines.</p><button className="primary" onClick={()=>setPage('catalogue')}>Explore schools <span>→</span></button></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book-graphic">✦</div><span className="art-label label-a">LEARN</span><span className="art-label label-b">QUESTION</span><span className="art-label label-c">CREATE</span></div></section>
    <div className="section-heading"><div><div className="eyebrow">YOUR LEARNING</div><h2>Learning at a glance</h2></div><button className="text-button" onClick={()=>setPage('my-learning')}>View my learning →</button></div>
    <div className="stat-grid"><Stat label="Enrolled courses" value={enrolled.length} icon="▦"/><Stat label="Lessons completed" value={completedCount} icon="✓"/><Stat label="Lessons mastered" value={learnerDashboard.mastered?.length||0} icon="◆"/><Stat label="Overall progress" value={overall+'%'} icon="◴"/><Stat label="Available courses" value={catalogueConnection==='ready'?courses.length:catalogueConnection==='loading'?'Loading…':'Unavailable'} icon="⌘"/></div>
    <div className="section-heading"><div><div className="eyebrow">CONTINUE LEARNING</div><h2>Your courses</h2></div><button className="text-button" onClick={()=>setPage('catalogue')}>View programme pathways →</button></div>
    {catalogueConnection==='ready'?<div className="course-grid">{courses.filter(c=>enrolled.includes(c.id)).slice(0,3).map(c=><CourseCard key={c.id} c={c} done={c.lessons.filter((_,i)=>done[c.id+'-'+i]).length} onClick={()=>goCourse(c.id)}/>)}</div>:<section className="panel" role="status" aria-live="polite"><div className="panel-title">{catalogueConnection==='loading'?'Connecting to the live catalogue':'Catalogue connection unavailable'}</div><p>{catalogueConnection==='loading'?'Nova is retrieving the published programme inventory. Demo starter courses are not counted as published programmes.':'The live programme catalogue could not be reached. The seven local starter courses are demo fallbacks only and do not represent Nova’s published inventory. Refresh the page to retry.'}</p></section>}
   </>}
   {page==='catalogue'&&(catalogueConnection==='ready'?<SchoolProgrammeView courses={courses} done={done} enrolled={enrolled} onOpenCourse={goCourse} onEnroll={enrollCourse}/>:<section className="panel" role="status" aria-live="polite"><div className="panel-title">{catalogueConnection==='loading'?'Connecting to the live catalogue':'Catalogue connection unavailable'}</div><p>{catalogueConnection==='loading'?'Nova is retrieving the published programme inventory. Please wait; demo starter courses are not the production catalogue.':'The live programme catalogue could not be reached. The seven local starter courses are demo fallbacks only and are not being presented as published programmes. Refresh the page to retry.'}</p></section>)}
   {page==='practical'&&<PracticalLearningHub/>}
   {page==='accessibility'&&<AccessibilityPreferences/>}
   {page==='innovation'&&<InnovationHub/>}
   {page==='careers'&&<CareersHub/>}
   {page==='mentors'&&<MentorshipHub/>}
   {page==='aid'&&<StudentAidHub/>}
   {page==='languages'&&<><PageIntro eyebrow="NOVA · CROSS-FACULTY LEARNING" title="Language Learning Centre" text="Language learning is open to learners across every faculty. Each pathway develops listening, speaking, reading, writing and intercultural communication through structured classroom sessions."/><section className="panel" style={{marginBottom:18}}><div className="panel-title">Pilot pathways <span>Educator review required before enrolment</span></div><p>Nova is preparing beginner pathways in French, Modern Standard Arabic and Standard Mandarin. These pathways are not open for enrolment until qualified educators review the language content, audio, assessments and accessibility.</p><div className="stat-grid"><Stat label="French" value="A1-aligned" icon="FR"/><Stat label="Arabic" value="MSA foundation" icon="ع"/><Stat label="Mandarin" value="Beginner" icon="中"/></div></section><section className="panel" style={{marginBottom:18}}><div className="panel-title">Professional communication and AI-era language practice <span>Blueprint prepared · review pending</span></div><p>Advanced learners will practise business correspondence, negotiation, sector terminology, translation-memory workflows, AI-assisted translation review, localisation, confidentiality, copyright and human quality assurance. This is a curriculum blueprint, not yet a published course; language-specific educators and practising professionals must review it before release.</p></section>{courses.filter(c=>c.discipline==='Language Learning Centre').length>0?<section className="faculty-section"><div className="faculty-heading"><div><div className="eyebrow">AVAILABLE PROGRAMMES</div><h2>Language courses</h2></div><span>{courses.filter(c=>c.discipline==='Language Learning Centre').length} available pathways</span></div><div className="course-grid">{courses.filter(c=>c.discipline==='Language Learning Centre').map(c=><CourseCard key={c.id} c={c} done={c.lessons.filter((_,i)=>done[c.id+'-'+i]).length} onClick={()=>goCourse(c.id)} enrolled={enrolled.includes(c.id)} onEnroll={()=>enrollCourse(c.id)}/>)}</div></section>:<section className="panel"><h2>Coming through academic review</h2><p>French, Arabic and Mandarin lesson sequences have been prepared, but enrolment remains disabled until the review and release conditions are satisfied.</p></section>}</>}
   {page==='course'&&<><button className="back-link" onClick={()=>setPage('catalogue')}>← Back to faculties and programmes</button><div className="course-hero"><div className="eyebrow">{course.discipline||"Computer Science"} · {course.year}</div><h1>{course.title}</h1><p>{course.desc}</p><div className="course-meta"><span>◷ {course.lessons.length} lessons</span><span>▤ {course.topics.length} topic areas</span><span>✓ {courseDone} completed</span></div><CourseReadiness courseId={course.slug||course.id} apiBase={apiBase} account={account} onOpenCourse={slug=>{const target=courses.find(item=>item.slug===slug);if(target)goCourse(target.id);}}/><button className="primary" onClick={()=>enrollCourse(course.id)} disabled={enrolled.includes(course.id)}>{enrolled.includes(course.id)?'Enrolled':'Enrol in programme'}</button></div>{isCSYear7&&<div className="panel" style={{marginBottom:16}}><div className="eyebrow">YEAR 7 · SPECIALISATION</div><h2>Explore the shared core and specialist tracks</h2><p>All learners begin with the 20-lesson research core. Use this selector to focus on one specialist track at a time. The published Year 7 course currently includes all five tracks, so its completion certificate requires the full 70-lesson programme.</p><div className="field"><label htmlFor="year7-track">Specialisation pathway</label><select id="year7-track" aria-label="Year 7 specialisation pathway" value={year7Track} onChange={event=>changeYear7Track(event.target.value)}>{year7Tracks.map(track=><option key={track.id} value={track.id}>{track.label}</option>)}</select></div><p className="muted">{year7Tracks.find(track=>track.id===year7Track)?.detail}</p></div>}<div className="lesson-layout"><section className="panel lesson-list"><div className="panel-title">Programme lessons <span>{isCSYear7?visibleLessonIndices.length:course.lessons.length} in view · {courseDone}/{course.lessons.length} completed</span></div>{visibleLessonIndices.map(i=>{const l=course.lessons[i];return <button key={i} className={'lesson-row '+(activeLesson===i?'selected':'')} onClick={()=>{setActiveLesson(i);setQuizResult('');setQuizAnswer('');setLabPassed(false);}}><span className={'lesson-check '+(done[course.id+'-'+i]?'checked':'')}>{done[course.id+'-'+i]?'✓':String(i+1).padStart(2,'0')}</span><span><b>{l[0]}</b><small>{done[course.id+'-'+i]?'Completed':'Lesson · Guided study'}</small></span><span className="lesson-arrow">›</span></button>})}</section><section className="panel lesson-content"><div className="eyebrow">LESSON {String(activeLesson+1).padStart(2,'0')}</div><h2>{course.lessons[activeLesson][0]}</h2><p>{course.lessons[activeLesson][1]}</p>{courseDetailLoading&&!course.lessons[activeLesson][2]&&<p role="status">Loading full lesson content…</p>}{course.lessons[activeLesson][2]?<><LessonBody content={course.lessons[activeLesson][2]} />{(course.discipline==='Language Learning Centre'||course.slug?.startsWith('language-'))&&<PronunciationPractice languageLabel={course.slug?.includes('arabic')?'Arabic':course.slug?.includes('mandarin')?'Mandarin Chinese':'French'} languageCode={course.slug?.includes('arabic')?'ar':course.slug?.includes('mandarin')?'zh-CN':'fr-FR'}/>}{course.id==='y1'&&activeLesson===0&&<PythonLab onPass={()=>setLabPassed(true)} onEdit={()=>setLabPassed(false)}/>}{course.id==='y1'&&activeLesson>0&&/python|programming|function|iteration|loop|list|dictionary|exception|debug|object|algorithm/i.test(course.lessons[activeLesson][0])&&<PythonConsole lessonTitle={course.lessons[activeLesson][0]} />}</>:<div className="learning-callout"><b>Learning activity</b><p>Write a short explanation in your own words, then create a small example that demonstrates the concept. Record any assumptions and questions for review.</p></div>}{account&&activeLessonId&&<LessonAssessment lessonId={activeLessonId} apiBase={apiBase} onUpdate={()=>syncLearnerData(localStorage.getItem('nova_token'))}/>}{account&&course.lessons[activeLesson][3]&&<LessonEvidence lessonId={course.lessons[activeLesson][3]} apiBase={apiBase} refreshKey={learnerDashboard.evidence.filter(item=>item.lesson?.id===activeLessonId).map(item=>item.status).join(',')}/>}{course.id==='y1'&&/boolean|logic|digital/i.test(course.lessons[activeLesson][0])&&<BooleanLogicLab/>}{(course.id==='y1'||course.discipline==='Mathematics')&&/calculus|derivative|polynomial|optimization/i.test(course.lessons[activeLesson][0])&&<MathWorkspace/>}{course.discipline==='Physics'&&<PhysicsWorkspace lessonTitle={course.lessons[activeLesson][0]}/>}{course.id==='y2'&&/algorithm|sorting|search|complexity|data structure/i.test(course.lessons[activeLesson][0])&&<AlgorithmLab/>}{course.id==='y3'&&/scheduling|operating system|deadlock|process|cpu/i.test(course.lessons[activeLesson][0])&&<OSSchedulerLab/>}{(course.id==='y3'||course.year==='Year 3')&&/mmu|virtual memory|page table|address translation/i.test(course.lessons[activeLesson][0])&&<MMULab/>}{(course.id==='y3'||course.year==='Year 3')&&/tcp|socket|network|http|packet/i.test(course.lessons[activeLesson][0])&&<TCPLab/>}{(course.id==='y3'||course.year==='Year 3')&&/raft|consensus|distributed systems|replication/i.test(course.lessons[activeLesson][0])&&<RaftLab/>}{(course.id==='y3'||course.year==='Year 3')&&/tf-idf|ranking|retrieval|inverted index|term statistics|search evaluation|neural retrieval/i.test(course.lessons[activeLesson][0])&&<TFIDFLab/>}{(course.id==='y7'||course.year==='Year 7')&&/sequence alignment|bioinformatics|dna sequence/i.test(course.lessons[activeLesson][0])&&<SequenceAlignmentLab/>}{(course.id==='y7'||course.year==='Year 7')&&/embedded|bit mask|register|gpio|memory-mapped|device driver/i.test(course.lessons[activeLesson][0])&&<RegisterLab/>}{(course.id==='y7'||course.year==='Year 7')&&/graphics|transform|rasterization|shader|vulkan|webgpu/i.test(course.lessons[activeLesson][0])&&<GraphicsTransformLab/>}{(course.id==='y6'||course.year==='Year 6'||course.id==='y7'||course.year==='Year 7')&&/security|threat|authori[sz]ation|memory-safety|exploit mitigation|malware/i.test(course.lessons[activeLesson][0])&&<ThreatModelLab/>}{course.id==='y4'&&/compiler|parser|lexical|ast/i.test(course.lessons[activeLesson][0])&&<CompilerLab/>}{(course.id==='y4'||course.year==='Year 4')&&/automata|finite state|regular language|dfa|nfa|formal languages/i.test(course.lessons[activeLesson][0])&&<DFALab/>}{(course.id==='y6'||course.year==='Year 6')&&/machine learning|gradient descent|linear regression|supervised learning|model training/i.test(course.lessons[activeLesson][0])&&<MLLab/>}{(course.id==='y2'||course.year==='Year 2')&&/database|sql|relational|transaction|postgres|query/i.test(course.lessons[activeLesson][0])&&<SQLLab/>}<h3>Lesson reflection and assessment</h3><p className="muted">Use the topic-specific knowledge checks and exercises in this lesson. Nova will not present a generic question as proof that you understand every subject.</p><div className="learning-callout"><b>Assessment workspace</b><p>Published quizzes and assignments are scored and stored through your Nova account. Open the Assessment Centre to attempt them and review feedback.</p><button className="secondary" onClick={()=>setPage('assessments')}>Open assessments →</button></div>{course.id==='y1'&&activeLesson===0&&<p className="muted">Practical completion requirement for this introductory lesson: run the Python function lab and pass all four test cases. Lab passed: {labPassed?'yes':'not yet'}.</p>}<p className="muted">Lesson completion progress is separate from formal mastery. A lesson-linked quiz records mastery only after its passing threshold is met and any required practical evidence is accepted. The first Python lab also requires passing its practical tests and knowledge check.</p>{!account&&<p className="feedback">Sign in to submit lesson evidence and record mastery.</p>}{account&&activeLessonId&&!hasAcceptedEvidence&&<div className="learning-callout"><b>Evidence review required</b><p>Submit your practical work, proof or technical reflection above. After an instructor accepts it, refresh your review status here to unlock mastery recording.</p><button className="secondary" onClick={()=>syncLearnerData(localStorage.getItem('nova_token'))}>Refresh review status</button></div>}<div className="lesson-footer"><button className="secondary" onClick={()=>{setActiveLesson(visibleLessonIndices[Math.max(0,visibleLessonPosition-1)]??0);setQuizResult('');setQuizAnswer('');setLabPassed(false);}} disabled={visibleLessonPosition<=0}>Previous</button><button className="primary" onClick={()=>{toggleDone(course.id,activeLesson);if(visibleLessonPosition<visibleLessonIndices.length-1){setActiveLesson(visibleLessonIndices[visibleLessonPosition+1]);setQuizResult('');setQuizAnswer('');setLabPassed(false);}}}>{done[course.id+'-'+activeLesson]?'Reopen lesson':!account?'Record demo progress':!enrolled.includes(course.id)?'Enrol to record progress':'Mark lesson complete'}{visibleLessonPosition<visibleLessonIndices.length-1?' & next':''}</button></div><CourseResources course={course} onBrowse={() => setPage('resources')} /></section></div></>}
   {page==='my-learning'&&<><PageIntro eyebrow="LEARNER SPACE" title="My learning" text="Your enrolled programmes and learning progress. Sign in to sync enrolments and completion records across devices."/><div className="progress-banner"><div><b>{overall}%</b><span>Overall lesson completion</span></div><div className="progress-track"><i style={{width:overall+'%'}}/></div></div><div className="course-grid">{courses.filter(c=>enrolled.includes(c.id)).map(c=><CourseCard key={c.id} c={c} done={c.lessons.filter((_,i)=>done[c.id+'-'+i]).length} onClick={()=>goCourse(c.id)}/>)}</div>{account&&<SecureFiles apiBase={apiBase}/>} {account&&<Certificates apiBase={apiBase} courseProgress={learnerDashboard.courseProgress}/>} {account&&<section className="panel" style={{marginBottom:18}}><div className="panel-title">Assessment history <span>{learnerDashboard.quizAttempts.length+learnerDashboard.submissions.length} records</span></div><h3>Quiz attempts</h3>{learnerDashboard.quizAttempts.length?learnerDashboard.quizAttempts.map(a=><div className="admin-course" key={a.id}><b>{a.quiz.title}</b><span>{a.quiz.course.year} · {a.quiz.course.title} · {a.score}/{a.totalPoints} points · {new Date(a.submittedAt).toLocaleDateString()}</span>{a.answers?.length>0&&<details><summary>Review answers and explanations</summary>{a.answers.slice().sort((x,y)=>x.question.position-y.question.position).map((answer,index)=><p key={answer.id}><strong>{answer.isCorrect?'Correct':'Review'} · {index+1}. {answer.question.prompt}</strong><br/>Your answer: {answer.answer}<br/>Correct answer: {answer.question.correctAnswer}<br/>{answer.question.explanation}</p>)}</details>}</div>):<p className="muted">No quiz attempts recorded yet.</p>}<h3>Assignment submissions</h3>{learnerDashboard.submissions.length?learnerDashboard.submissions.map(s=><div className="admin-course" key={s.id}><b>{s.assignment.title}</b><span>{s.assignment.course.year} · {s.assignment.course.title} · {s.moderationStatus==='PENDING'?'Awaiting independent moderation':s.moderationStatus==='RETURNED'?'Returned to original grader for revision':s.score===null?'Awaiting grading':s.score+'/'+s.assignment.maxPoints} · {new Date(s.submittedAt).toLocaleDateString()}</span>{s.feedback&&<p>{s.feedback}</p>}</div>):<p className="muted">No assignments submitted yet.</p>}<h3>Lesson evidence and instructor feedback</h3>{learnerDashboard.evidence?.length?learnerDashboard.evidence.map(e=><div className="admin-course" key={e.id}><b>{e.lesson.title} · {e.status}</b><span>{e.lesson.course.year} · {e.lesson.course.title} · {e.kind} · {new Date(e.submittedAt).toLocaleDateString()}</span>{e.feedback&&<p>{e.feedback}</p>}{e.score!==null&&e.score!==undefined&&<small>Score: {e.score}/100</small>}</div>):<p className="muted">No lesson evidence submitted yet.</p>}</section>} {account&&<section className="panel" style={{marginBottom:18}}><div className="panel-title">Demonstrated learning <span>{learnerDashboard.evidence.filter(item=>item.status==='ACCEPTED').length} accepted artifacts</span></div><p className="muted">Study completion and demonstrated mastery are tracked separately. An instructor must accept evidence for every published lesson before Nova can issue a programme certificate.</p>{learnerDashboard.courseProgress.map(item=><div className="admin-course" key={item.courseId}><b>{item.title}</b><span>{item.completedLessons}/{item.totalLessons} lessons studied · {item.acceptedEvidenceLessons||0}/{item.totalLessons} lessons with accepted evidence</span></div>)}{learnerDashboard.evidence.length?learnerDashboard.evidence.slice(0,20).map(item=><article className="saved-note" key={item.id}><b>{item.lesson.course.title} · {item.lesson.title}</b><span>{item.kind} · {item.status} · {new Date(item.submittedAt).toLocaleDateString()}</span>{item.score!==null&&item.score!==undefined&&<p>Instructor score: {item.score}/100</p>}{item.reviewer?.name&&<p>Reviewed by {item.reviewer.name}</p>}{item.feedback&&<p>{item.feedback}</p>}</article>):<p className="muted">No lesson evidence submitted yet. Open a lesson in the classroom to submit a practical artifact, proof or technical reflection.</p>}</section>}<section className="panel assignment-panel"><div className="eyebrow">PRACTICAL WORK</div><h2>Learning journal / assignment draft</h2><p className="muted">Use this space to draft a response. This demo does not upload files or send work to an instructor.</p><textarea value={assignment} onChange={e=>{setAssignment(e.target.value);setSubmitted(false)}} placeholder="Write your reflection, solution outline or assignment draft…"/><button className="primary" onClick={()=>setSubmitted(true)}>Save draft</button>{submitted&&<span className="success-note">Draft saved in this browser.</span>}</section></>}
   {page==='resources'&&<ResourceLibrary/>}
   {page==='community'&&<Forum apiBase={apiBase} account={account}/>}
   {page==='account'&&<><PageIntro eyebrow="YOUR NOVA IDENTITY" title={account?'Your account':'Access Nova'} text={account?'Your account is connected to Nova.':'Create a learner account or sign in to sync research notes and use account-based learning services.'}/>{account?<section className="panel account-panel"><div className="eyebrow">SIGNED IN</div><h2>{account.name}</h2><p>{account.email}</p><p className="muted">Role: {account.role}</p><button className="secondary" onClick={signOut}>Sign out</button></section>:<section className="panel account-panel">{authMode!=='forgot'&&authMode!=='reset'?<div className="auth-tabs"><button className={authMode==='login'?'active':''} onClick={()=>{setAuthMode('login');setAuthError('')}}>Sign in</button><button className={authMode==='register'?'active':''} onClick={()=>{setAuthMode('register');setAuthError('')}}>Create account</button></div>:<div className="auth-tabs"><b>{authMode==='forgot'?'Recover your password':'Choose a new password'}</b></div>}{authMode==='register'&&<label>Full name<input value={authForm.name} onChange={e=>setAuthForm(p=>({...p,name:e.target.value}))} placeholder="Your name"/></label>}{authMode!=='reset'&&<label>Email address<input type="email" value={authForm.email} onChange={e=>setAuthForm(p=>({...p,email:e.target.value}))} placeholder="you@example.com"/></label>}{authMode!=='forgot'&&<label>{authMode==='reset'?'New password':'Password'}<input type="password" value={authForm.password} onChange={e=>setAuthForm(p=>({...p,password:e.target.value}))} placeholder={authMode==='register'||authMode==='reset'?'At least 12 characters':'Your password'}/></label>}{authError&&<div className="api-error">{authError}{authMode==='login'&&authError.toLowerCase().includes('verify your email')&&<button className="text-button" onClick={async()=>{try{const r=await fetch(apiBase+'/api/auth/resend-verification',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:authForm.email})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not resend verification.');setAuthError(j.message||'Verification link requested.');}catch(e){setAuthError(e.message);}}}>Resend verification link</button>}</div>}<button className="primary" onClick={submitAuth} disabled={authBusy||!authForm.email&&authMode!=='reset'||!authForm.password&&authMode!=='forgot'||(authMode==='register'&&(!authForm.name||authForm.password.length<12))||(authMode==='reset'&&(!resetToken||authForm.password.length<12))}>{authBusy?'Please wait…':authMode==='register'?'Create learner account':authMode==='forgot'?'Send password reset link':authMode==='reset'?'Update password':'Sign in'}</button>{authMode==='login'&&<button className="text-button" onClick={()=>{setAuthMode('forgot');setAuthError('')}}>Forgot password?</button>}{(authMode==='forgot'||authMode==='reset')&&<button className="text-button" onClick={()=>{setAuthMode('login');setAuthError('')}}>Back to sign in</button>}<p className="api-footnote">New registrations receive the learner role. Instructor and administrator permissions must be granted by a Nova administrator; they cannot be selected during registration.</p></section>}</>}
   {page==='research'&&<><PageIntro eyebrow="EVIDENCE AND INQUIRY" title="Research centre" text="Search scholarly records, inspect citation networks and build evidence-based literature notes."/><div className="research-banner"><div className="research-symbol">⌕</div><div><h2>Free scholarly discovery</h2><p>Nova searches Crossref and Semantic Scholar directly. Crossref supplies publisher-deposited DOI metadata; Semantic Scholar adds abstracts, citation counts and open-access links where available. These sources do not automatically determine whether a citation supports or contradicts a claim.</p><span className="api-source-label">Live sources: Crossref REST API · Semantic Scholar Academic Graph API</span></div></div><ResearchSearch/></>}
   {page==='records'&&account?.role==='LEARNER'&&<AcademicRecord apiBase={apiBase} account={account}/>}
   {page==='support'&&account&&<SupportCentre apiBase={apiBase} account={account}/>}
   {page==='assessments'&&<AssessmentCentre account={account} courses={courses} />}
   {page==='admissions'&&account?.role==='LEARNER'&&<Admissions apiBase={apiBase}/>}
   {page==='admin'&&account?.role==='ADMIN'&&<AdminConsole apiBase={apiBase}/>}
   {page==='manage'&&(role==='instructor'||account?.role==='ADMIN')&&<><PageIntro eyebrow="INSTRUCTOR WORKSPACE" title="Course management" text="Create and publish live course content and course-specific resources. Instructor and administrator permissions are enforced by the Nova API."/><div className="panel" style={{marginBottom:18}}><div className="eyebrow">COURSE AUTHORING</div><h2>Build and publish learning content</h2><p className="muted">Create lessons, quizzes and assignments for existing Nova programmes. Publishing makes the item visible to enrolled learners.</p><CourseAuthoring courses={courses}/></div><div className="stat-grid"><Stat label="Published programmes" value={courses.length} icon="▦"/><Stat label="My enrolments" value={enrolled.length} icon="♙"/><Stat label="Published lesson records" value={totalLessons} icon="✓"/></div><CourseResourceManager apiBase={apiBase} onChange={()=>setCourseDetailsLoaded({})}/><div className="panel" style={{marginBottom:18}}><div className="eyebrow">ACADEMIC REVIEW</div><h2>Submitted lesson evidence</h2><EvidenceReview apiBase={apiBase}/></div>{account?.role==='INSTRUCTOR'&&<ModerationQueue apiBase={apiBase}/>}<div className="panel"><div className="panel-title">Programme structure <span>7-year pathway</span></div>{courses.map(c=><div className="admin-course" key={c.id}><b>{c.year} — {c.title}</b><span>{c.discipline||"Computer Science"} · {c.lessons.length} lessons · {c.topics.length} topic groups</span></div>)}</div></>}
   <footer className="footer">Nova Knowledge Commons · Open learning, research and discovery across disciplines.<br/><span>Nova is an independent learning platform, not an accredited degree-awarding institution. Nova certificates document course completion only; they are not accredited degrees or professional licences. Academic learning aid only. Verify important claims against primary sources.</span></footer>
  </div></main></div>
}
function Stat({label,value,icon}){return <div className="stat-card"><span className="stat-icon">{icon}</span><div><b>{value}</b><small>{label}</small></div></div>}
function PageIntro({eyebrow,title,text}){return <div className="page-intro"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{text}</p></div>}
function CourseCard({c,done,onClick,enrolled,onEnroll}){const pct=Math.round(done/c.lessons.length*100);return <article className="course-card"><div className="card-top"><span className="year-pill">{c.year}</span><span className="card-symbol">✳</span></div><div className="card-tag">{c.discipline||c.tag}</div><h3>{c.title}</h3><p>{c.desc}</p><div className="topic-chips">{c.topics.slice(0,3).map(t=><span key={t}>{t}</span>)}</div><div className="card-progress"><div><small>{done}/{c.lessons.length} lessons</small><b>{pct}%</b></div><div className="progress-track"><i style={{width:pct+'%'}}/></div></div><div className="card-actions"><button className="secondary" onClick={onClick}>View programme →</button>{onEnroll&&!enrolled&&<button className="text-button" onClick={onEnroll}>Enrol +</button>}</div></article>}
function ResearchSearch(){const [term,setTerm]=useState('');const [source,setSource]=useState('both');const [loading,setLoading]=useState(false);const [error,setError]=useState('');const [results,setResults]=useState([]);const userKey=readStore('nova_user',null)?.id||'guest';const researchStorageKey='nova_research_notes_'+userKey;const [saved,setSaved]=useState(()=>readStore(researchStorageKey,[]));const [notes,setNotes]=useState({});const [passages,setPassages]=useState({});const [labels,setLabels]=useState({});const apiBase=(import.meta.env.VITE_NOVA_API_URL||'http://localhost:4000').replace(/\/$/,'');useEffect(()=>localStorage.setItem(researchStorageKey,JSON.stringify(saved)),[saved,researchStorageKey]);useEffect(()=>{const token=localStorage.getItem('nova_token');if(!token)return;fetch(apiBase+'/api/research-notes',{headers:{Authorization:'Bearer '+token}}).then(r=>r.ok?r.json():null).then(data=>{if(!data?.notes)return;const labels={SUPPORTING:'Supporting',CONTRASTING:'Contrasting',MENTIONING:'Mentioning',METHODOLOGICAL:'Methodological / contextual',NOT_ASSESSED:'Not assessed'};const remote=data.notes.map(n=>({id:n.id,title:n.title,provider:n.provider||'Saved research',doi:n.doi||'',url:n.sourceUrl||'',year:n.publicationYear||'',assessment:labels[n.assessment]||'Not assessed',criticalNote:n.criticalNote||'',citationPassage:n.citationPassage||'',savedAt:n.updatedAt}));setSaved(prev=>[...remote,...prev.filter(x=>!remote.some(y=>y.doi&&y.doi===x.doi))]);}).catch(()=>{});},[]);const search=async()=>{if(!term.trim())return;setLoading(true);setError('');setResults([]);try{const r=await fetch(apiBase+'/api/research/search?q='+encodeURIComponent(term)+'&source='+source);const j=await r.json();if(!r.ok)throw Error(j.error||'Research search unavailable');setResults(j.items||[]);if(j.warnings?.length)setError('Some providers were temporarily unavailable. Results from the responding source are shown.');if(!j.items?.length)setError('No records found. Try a broader search.');}catch(e){setError(e.message||'Could not connect to Nova research service.');}finally{setLoading(false);}};const save=async r=>{const assessmentMap={'Supporting':'SUPPORTING','Contrasting':'CONTRASTING','Mentioning':'MENTIONING','Methodological / contextual':'METHODOLOGICAL','Not assessed':'NOT_ASSESSED'};const item={...r,assessment:labels[r.id]||'Not assessed',criticalNote:notes[r.id]||'',citationPassage:passages[r.id]||'',savedAt:new Date().toISOString()};const token=localStorage.getItem('nova_token');if(token){try{const response=await fetch(apiBase+'/api/research-notes',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({title:r.title,provider:r.provider,doi:r.doi||undefined,sourceUrl:r.url||undefined,publicationYear:r.year||undefined,assessment:assessmentMap[item.assessment],criticalNote:item.criticalNote,citationPassage:item.citationPassage})});if(!response.ok)throw Error('Backend rejected note');const saved=await response.json();setSaved(p=>[{...item,id:saved.note.id},...p]);return;}catch{setError('Could not sync note to your account; saved in this browser instead.');}}setSaved(p=>[item,...p]);};return <div className="research-search-wrap"><section className="panel research-search"><div className="panel-title">Search scholarly literature <span>Nova API · live sources</span></div><div className="search-controls"><input value={term} onChange={e=>setTerm(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()} placeholder="Search a topic, title or research question…"/><select value={source} onChange={e=>setSource(e.target.value)}><option value="both">Both free sources</option><option value="crossref">Crossref</option><option value="semantic">Semantic Scholar</option></select><button className="primary" onClick={search} disabled={loading||!term.trim()}>{loading?'Searching…':'Search papers'}</button></div><p className="api-footnote">Nova's server handles provider requests. Crossref needs no key; a Semantic Scholar key, if configured, stays on the server.</p>{error&&<p className="api-error">{error}</p>}</section>{results.length>0&&<section className="panel results-panel"><div className="panel-title">Results <span>{results.length} records</span></div>{results.map(r=><article className="paper-result" key={r.id}><div className="paper-provider">{r.provider} · {r.year||'Year unavailable'}</div><h3>{r.title}</h3><p className="paper-authors">{r.authors||'Author details unavailable'}</p>{r.abstract&&<p className="paper-abstract">{r.abstract}{r.abstract.length>=700?'…':''}</p>}<div className="paper-facts"><span>{r.doi?'DOI: '+r.doi:'DOI unavailable'}</span>{r.citations!==null&&<span>{r.citations} citations (provider count)</span>}</div><div className="paper-links">{r.url&&<a href={r.url} target="_blank" rel="noreferrer">Record ↗</a>}{r.pdf&&<a href={r.pdf} target="_blank" rel="noreferrer">Open-access PDF ↗</a>}{r.doi&&<a href={'https://doi.org/'+r.doi} target="_blank" rel="noreferrer">Resolve DOI ↗</a>}</div><details className="paper-note"><summary>Assess and save note</summary><label>Your assessment after reading the cited passage<select value={labels[r.id]||'Not assessed'} onChange={e=>setLabels(p=>({...p,[r.id]:e.target.value}))}><option>Not assessed</option><option>Supporting</option><option>Contrasting</option><option>Mentioning</option><option>Methodological / contextual</option></select></label><textarea value={passages[r.id]||''} onChange={e=>setPassages(p=>({...p,[r.id]:e.target.value}))} placeholder="Paste the exact cited passage and page/section reference (if available)…"/><textarea value={notes[r.id]||''} onChange={e=>setNotes(p=>({...p,[r.id]:e.target.value}))} placeholder="Assess how the passage relates to your claim; record methods and limitations…"/><button className="secondary" onClick={()=>save(r)}>Save research note</button></details></article>)}</section>}<section className="panel saved-research"><div className="panel-title">My research notes <span>{saved.length} saved {localStorage.getItem('nova_token')?'in this session / browser':'locally'}</span></div>{saved.length?saved.map((r,i)=><article className="saved-note" key={r.id+i}><b>{r.title}</b><span>{r.provider} · {r.year} · {r.assessment} · {r.doi||'No DOI'}</span>{r.citationPassage&&<blockquote>{r.citationPassage}</blockquote>}{r.criticalNote&&<p>{r.criticalNote}</p>}{r.url&&<a href={r.url} target="_blank" rel="noreferrer">Open record ↗</a>}<button className="text-button" onClick={async()=>{const token=localStorage.getItem('nova_token');if(token&&!String(r.id).startsWith('cr:')&&!String(r.id).startsWith('s2:')){const response=await fetch(apiBase+'/api/research-notes/'+r.id,{method:'DELETE',headers:{Authorization:'Bearer '+token}});if(!response.ok){setError('Could not delete the server research note.');return;}}setSaved(p=>p.filter(x=>x.id!==r.id));}}>Delete note</button></article>):<p className="muted">Search and save an evidence note. Sign in to sync notes to your account once account access is enabled.</p>}</section></div>}


function CourseAuthoring({courses}){
 const api=(import.meta.env.VITE_NOVA_API_URL||'http://localhost:4000').replace(/\/$/,'');
 const [courseId,setCourseId]=useState('');
 const [remoteCourses,setRemoteCourses]=useState([]);
 const [kind,setKind]=useState('lesson');
 const [courseTitle,setCourseTitle]=useState('');
 const [courseDiscipline,setCourseDiscipline]=useState('Computer Science');
 const [courseDescription,setCourseDescription]=useState('');
 const [courseYear,setCourseYear]=useState('1');
 const [courseSlug,setCourseSlug]=useState('');
 const loadCourses=async()=>{const r=await fetch(api+'/api/instructor/courses',{headers:{Authorization:'Bearer '+localStorage.getItem('nova_token')}});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not load programmes');setRemoteCourses(j.courses||[]);};
 useEffect(()=>{loadCourses().catch(e=>setNotice(e.message));},[]);
 const [title,setTitle]=useState('');
 const [description,setDescription]=useState('');
 const [body,setBody]=useState('');
 const [question,setQuestion]=useState('');
 const [options,setOptions]=useState('Option A, Option B, Option C');
 const [correct,setCorrect]=useState('');
 const [explanation,setExplanation]=useState('');
 const [points,setPoints]=useState(1);
 const [maxPoints,setMaxPoints]=useState(100);
 const [lessonId,setLessonId]=useState('');
 const [passingScore,setPassingScore]=useState(80);
 const [requiresPracticalEvidence,setRequiresPracticalEvidence]=useState(false);
 const [requiresModeration,setRequiresModeration]=useState(false);
 const [masteryThreshold,setMasteryThreshold]=useState(80);
 const [published,setPublished]=useState(false);
 const [busy,setBusy]=useState(false);
 const [notice,setNotice]=useState('');
 const token=localStorage.getItem('nova_token');
 const createCourse=async()=>{
  const slug=(courseSlug||courseTitle).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  if(!courseTitle.trim()||courseDescription.trim().length<10||slug.length<3){setNotice('Enter a course title, a description of at least 10 characters and a valid slug.');return;}
  setBusy(true);setNotice('');
  try{const r=await fetch(api+'/api/instructor/courses',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({title:courseTitle,description:courseDescription,year:Number(courseYear),discipline:courseDiscipline,slug,published:false})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not create programme.');await loadCourses();setCourseId(j.course.id);setCourseTitle('');setCourseDescription('');setCourseSlug('');setCourseDiscipline('Computer Science');setNotice('Programme created as an unpublished draft. Add lessons and assessments below.');}
  catch(e){setNotice(e.message||'Request failed.');}finally{setBusy(false);}
 };
 const publishCourse=async()=>{
  if(!courseId){setNotice('Choose a programme first.');return;}
  setBusy(true);setNotice('');
  try{const r=await fetch(api+'/api/instructor/courses/'+courseId,{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({published:true})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not publish programme.');await loadCourses();setNotice('Programme published.');}
  catch(e){setNotice(e.message||'Request failed.');}finally{setBusy(false);}
 };
 const submit=async()=>{
  if(!courseId||!title.trim()){setNotice('Choose a programme and enter a title.');return;}
  const headers={'Content-Type':'application/json',Authorization:'Bearer '+token};
  let path='',payload={};
  if(kind==='lesson'){path='/api/instructor/courses/'+courseId+'/lessons';payload={title,summary:description,body,published,requiresPracticalEvidence,masteryThreshold:Number(masteryThreshold)};}
  if(kind==='assignment'){path='/api/instructor/courses/'+courseId+'/assignments';payload={title,instructions:description,maxPoints:Number(maxPoints),published,requiresModeration};}
  if(kind==='quiz'){
   const choices=options.split(',').map(x=>x.trim()).filter(Boolean);
   path='/api/instructor/courses/'+courseId+'/quizzes';
   payload={title,description,published,lessonId:lessonId||undefined,passingScore:Number(passingScore),questions:[{prompt:question,options:choices,correctAnswer:correct,explanation,points:Number(points)}]};
  }
  setBusy(true);setNotice('');
  try{const r=await fetch(api+path,{method:'POST',headers,body:JSON.stringify(payload)});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not create content.');await loadCourses();setLessonId('');setNotice('Created successfully'+(published?' and published.':'.'));setTitle('');setDescription('');setBody('');setQuestion('');setCorrect('');setExplanation('');}
  catch(e){setNotice(e.message||'Request failed.');}
  finally{setBusy(false);}
 };
 return <div>
  <div className="authoring-form" style={{marginBottom:18}}>
   <label>New programme title<input value={courseTitle} onChange={e=>setCourseTitle(e.target.value)} placeholder="e.g. Foundations of Data Science"/></label>
   <label>Discipline / faculty<input value={courseDiscipline} onChange={e=>setCourseDiscipline(e.target.value)} placeholder="e.g. Mathematics, Physics, Biology, Engineering"/></label>
   <label>Year<select value={courseYear} onChange={e=>setCourseYear(e.target.value)}>{[1,2,3,4,5,6,7].map(y=><option key={y} value={y}>Year {y}</option>)}</select></label>
   <label>Programme slug<input value={courseSlug} onChange={e=>setCourseSlug(e.target.value)} placeholder="Optional; generated from title"/></label>
   <label>Programme description<textarea value={courseDescription} onChange={e=>setCourseDescription(e.target.value)} placeholder="Describe scope, outcomes and prerequisites"/></label>
   <button className="primary" onClick={createCourse} disabled={busy||!courseTitle.trim()}>Create programme draft</button>
  </div>
  <div className="authoring-form">
  <label>Programme<select value={courseId} onChange={e=>{setCourseId(e.target.value);setLessonId('');}}><option value="">Choose a programme…</option>{remoteCourses.map(c=><option key={c.id} value={c.id}>{c.discipline||"Computer Science"} · Year {c.year} — {c.title}</option>)}</select></label>
  <button className="secondary" onClick={publishCourse} disabled={busy||!courseId}>Publish selected programme</button>
  <label>Content type<select value={kind} onChange={e=>setKind(e.target.value)}><option value="lesson">Lesson</option><option value="quiz">Multiple-choice quiz</option><option value="assignment">Assignment</option></select></label>
  <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Content title"/></label>
  {kind==='lesson'&&<><label>Lesson summary<textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Learning objectives and short summary"/></label><label>Lesson body<textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write lesson notes, examples and activities…"/></label><label className="publish-toggle"><input type="checkbox" checked={requiresPracticalEvidence} onChange={e=>setRequiresPracticalEvidence(e.target.checked)}/> Require approved practical evidence before mastery</label><label>Mastery threshold (%)<input type="number" min="50" max="100" value={masteryThreshold} onChange={e=>setMasteryThreshold(e.target.value)}/></label></>}
  {kind==='assignment'&&<><label>Instructions<textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Explain the task, deliverables and submission requirements"/></label><label>Maximum points<input type="number" min="1" max="10000" value={maxPoints} onChange={e=>setMaxPoints(e.target.value)}/></label><label className="publish-toggle"><input type="checkbox" checked={requiresModeration} onChange={e=>setRequiresModeration(e.target.checked)}/> Require independent second-marker review before the grade is released</label><small className="muted">At least two instructors must be assigned to this programme. The original grader cannot approve their own marking.</small></>}
  {kind==='quiz'&&<><label>Description<textarea value={description} onChange={e=>setDescription(e.target.value)}/></label><label>Attach to lesson<select value={lessonId} onChange={e=>setLessonId(e.target.value)}><option value="">Course-level quiz (not lesson mastery)</option>{(remoteCourses.find(c=>c.id===courseId)?.lessons||[]).map(l=><option key={l.id} value={l.id}>Lesson {l.position}: {l.title}</option>)}</select></label><label>Passing threshold (%)<input type="number" min="50" max="100" value={passingScore} onChange={e=>setPassingScore(e.target.value)}/></label><label>Question<textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Enter a question"/></label><label>Answer options<input value={options} onChange={e=>setOptions(e.target.value)} placeholder="Separate options with commas"/></label><label>Correct answer<input value={correct} onChange={e=>setCorrect(e.target.value)} placeholder="Must exactly match one option"/></label><label>Explanation<textarea value={explanation} onChange={e=>setExplanation(e.target.value)}/></label><label>Points<input type="number" min="1" max="100" value={points} onChange={e=>setPoints(e.target.value)}/></label></>}
  <label className="publish-toggle"><input type="checkbox" checked={published} onChange={e=>setPublished(e.target.checked)}/> Publish immediately</label>
  <button className="primary" onClick={submit} disabled={busy||!courseId||!title.trim()}>{busy?'Saving…':'Create '+kind}</button>
  {notice&&<p className="feedback" role="status">{notice}</p>}
  </div>
 </div>;
}

function AssessmentCentre({account,courses}){
 const api=(import.meta.env.VITE_NOVA_API_URL||'http://localhost:4000').replace(/\/$/,'');
 const token=localStorage.getItem('nova_token');
 const headers=token?{Authorization:'Bearer '+token}:{};
 const instructor=['INSTRUCTOR','ADMIN'].includes(account?.role);
 const [items,setItems]=useState([]);
 const [submissions,setSubmissions]=useState([]);
 const [answers,setAnswers]=useState({});
 const [quizResults,setQuizResults]=useState({});
 const [drafts,setDrafts]=useState({});
 const [assignmentFiles,setAssignmentFiles]=useState({});
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const [grading,setGrading]=useState({});
 const load=async()=>{
  if(!token){setMessage('Sign in to view assessments and submit work.');return;}
  setBusy(true);setMessage('');
  try{
   if(instructor){
    const r=await fetch(api+'/api/instructor/submissions',{headers});
    const j=await r.json();if(!r.ok)throw Error(j.error||'Could not load submissions.');
    setSubmissions(j.submissions||[]);
   }else{
    const enrolledRes=await fetch(api+'/api/me/courses',{headers});
    const enrolledData=await enrolledRes.json();
    if(!enrolledRes.ok)throw Error(enrolledData.error||'Could not confirm programme enrolment.');
    const enrolledSlugs=new Set((enrolledData.enrollments||[]).map(e=>e.course?.slug).filter(Boolean));
    const activeCourses=courses.filter(c=>enrolledSlugs.has(c.slug||courseSlugs[c.id]));
    const details=await Promise.all(activeCourses.map(async c=>{
     const slug=c.slug||courseSlugs[c.id];
     const [courseRes,quizRes]=await Promise.all([
      fetch(api+'/api/courses/'+slug,{headers}),
      fetch(api+'/api/courses/'+slug+'/quizzes',{headers})
     ]);
     const cj=courseRes.ok?await courseRes.json():{course:null};
     const qj=quizRes.ok?await quizRes.json():{quizzes:[]};
     return {course:c,assignments:cj.course?.assignments||[],quizzes:qj.quizzes||[]};
    }));
    setItems(details);
   }
  }catch(e){setMessage(e.message||'Could not load assessment data.');}
  finally{setBusy(false);}
 };
 useEffect(()=>{load();},[account?.id,account?.role,courses]);
 const submitQuiz=async quiz=>{
  const selected=answers[quiz.id]||{};
  const payload={answers:quiz.questions.map(q=>({questionId:q.id,answer:selected[q.id]||''}))};
  if(payload.answers.some(a=>!a.answer)){setMessage('Answer every question before submitting.');return;}
  setBusy(true);setMessage('');
  try{const r=await fetch(api+'/api/quizzes/'+quiz.id+'/attempts',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(payload)});const j=await r.json();if(!r.ok)throw Error(j.error||'Quiz submission failed.');setQuizResults(p=>({...p,[quiz.id]:j.attempt}));setMessage('Quiz submitted. Score: '+j.attempt.score+' / '+j.attempt.totalPoints+'. Review each explanation below, then retry the quiz or revisit the lesson for any missed concept.');}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const uploadAssignmentFiles=async(assignment,selectedFiles)=>{
  const files=Array.from(selectedFiles||[]);
  if(!files.length)return;
  const existing=assignmentFiles[assignment.id]||[];
  if(existing.length+files.length>5){setMessage('You can attach up to five files to one assignment.');return;}
  setBusy(true);setMessage('');
  const added=[],createdAssets=[];
  try{
   for(const file of files){
    if(file.size<1||file.size>20*1024*1024)throw Error('Each attachment must be between 1 byte and 20 MB.');
    const created=await fetch(api+'/api/files',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({fileName:file.name,contentType:file.type||'',sizeBytes:file.size})});
    const record=await created.json();if(!created.ok)throw Error(record.error||'Could not register attachment.');
    createdAssets.push(record.asset);
    const uploaded=await fetch(api+'/api/files/'+record.asset.id+'/content',{method:'PUT',headers:{...headers,'Content-Type':'application/octet-stream'},body:file});
    const result=await uploaded.json();if(!uploaded.ok)throw Error(result.error||'Attachment upload failed.');
    added.push(record.asset);
   }
   setAssignmentFiles(p=>({...p,[assignment.id]:[...(p[assignment.id]||[]),...added]}));
   setMessage(added.length+' attachment(s) uploaded and ready to submit.');
  }catch(e){
   await Promise.all(createdAssets.map(file=>fetch(api+'/api/files/'+file.id,{method:'DELETE',headers}).catch(()=>{})));
   setMessage(e.message||'Attachment upload failed.');
  }finally{setBusy(false);}
 };
 const submitAssignment=async assignment=>{
  const content=drafts[assignment.id]||'';
  const attachments=assignmentFiles[assignment.id]||[];
  if(!content.trim()&&!attachments.length){setMessage('Write a response or attach at least one document before submitting.');return;}
  setBusy(true);setMessage('');
  try{
   const r=await fetch(api+'/api/assignments/'+assignment.id+'/submissions',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({content,attachmentIds:attachments.map(file=>file.id)})});
   const j=await r.json();if(!r.ok)throw Error(j.error||'Submission failed.');
   setMessage('Assignment submitted successfully with '+attachments.length+' attachment(s).');
   setDrafts(p=>({...p,[assignment.id]:''}));setAssignmentFiles(p=>({...p,[assignment.id]:[]}));
  }catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const downloadAttachment=async file=>{
  setBusy(true);setMessage('');
  try{
   const response=await fetch(api+'/api/files/'+file.id+'/content',{headers});
   if(!response.ok){const info=await response.json();throw Error(info.error||'Could not download attachment.');}
   const blob=await response.blob();const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=file.fileName;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
  }catch(e){setMessage(e.message||'Attachment download failed.');}finally{setBusy(false);}
 };
 const grade=async submission=>{
  const g=grading[submission.id]||{};
  if(g.score===''||g.score===undefined){setMessage('Enter a score before grading.');return;}
  setBusy(true);setMessage('');
  try{const r=await fetch(api+'/api/instructor/submissions/'+submission.id+'/grade',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({score:Number(g.score),feedback:g.feedback||''})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not save grade.');setMessage('Grade saved.');await load();}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 if(!account)return <section className="panel"><h2>Sign in required</h2><p>Sign in to Nova to access account-based quizzes, assignment submissions and grading.</p></section>;
 return <div className="assessment-centre">
  {message&&<div className="feedback" role="status">{message}</div>}
  {busy&&<p className="muted">Loading or saving assessment data…</p>}
  {instructor?<><div className="section-heading"><div><div className="eyebrow">INSTRUCTOR REVIEW</div><h2>Submitted assignments</h2></div><button className="secondary" onClick={load}>Refresh</button></div>
   {submissions.length===0?<p className="muted">No assignment submissions are waiting for review.</p>:submissions.map(s=><article className="panel" key={s.id} style={{marginBottom:14}}><div className="panel-title">{s.assignment.title}<span>{s.learner.name} · {s.assignment.course.title}</span></div>{s.content&&<p>{s.content}</p>}{s.attachments?.length>0&&<div className="submission-attachments"><b>Attached documents</b>{s.attachments.map(file=><div key={file.id}><span>{file.fileName} · {(file.sizeBytes/1024).toFixed(1)} KB</span><button className="secondary" onClick={()=>downloadAttachment(file)} disabled={busy}>Download</button></div>)}</div>}<p className="muted">Submitted {new Date(s.submittedAt).toLocaleString()} · Maximum {s.assignment.maxPoints} points</p>{s.moderationStatus==='PENDING'&&<p className="moderation-state">Awaiting independent second-marker review. The grade is locked until the moderator responds.</p>}{s.moderationStatus==='RETURNED'&&<p className="moderation-returned">Returned by {s.moderator?.name||'the independent moderator'} for revision: {s.moderationFeedback}</p>}{s.moderationStatus==='APPROVED'&&<p className="moderation-state">Independent second marker approved this grade.</p>}{(s.moderationStatus==='NOT_REQUIRED'||s.moderationStatus==='RETURNED'||account?.role==='ADMIN'&&s.moderationStatus==='APPROVED')&&<><label>Score<input type="number" min="0" max={s.assignment.maxPoints} value={grading[s.id]?.score??s.score??''} onChange={e=>setGrading(p=>({...p,[s.id]:{...p[s.id],score:e.target.value}}))}/></label><label>Feedback<textarea value={grading[s.id]?.feedback??s.feedback??''} onChange={e=>setGrading(p=>({...p,[s.id]:{...p[s.id],feedback:e.target.value}}))}/></label><button className="primary" onClick={()=>grade(s)} disabled={busy}>Save grade</button></>}</article>)}</>
  :<><div className="section-heading"><div><div className="eyebrow">LEARNER WORKSPACE</div><h2>Quizzes and assignments</h2></div><button className="secondary" onClick={load}>Refresh</button></div>
   {items.length===0&&<p className="muted">You are not enrolled in a programme yet. Open the Classroom, choose a programme and enrol to access its quizzes and applied assignments.</p>}
   {items.length>0&&items.every(x=>!x.quizzes.length&&!x.assignments.length)&&<p className="muted">No published quizzes or assignments are available in your enrolled programmes yet. Instructors can publish them from Course management.</p>}
   {items.map(group=>(<section key={group.course.id} style={{marginBottom:24}}><h3>{group.course.year} — {group.course.title}</h3>
    {group.quizzes.map(q=><article className="panel" key={q.id} style={{marginBottom:12}}><div className="panel-title">{q.title}<span>Quiz · {q.questions.length} questions</span></div><p>{q.description}</p>{q.questions.map(question=><fieldset key={question.id} style={{border:'0',padding:'10px 0'}}><legend><b>{question.position}. {question.prompt}</b></legend>{question.options.map(option=><label className="answer-option" key={option}><input type="radio" name={q.id+'-'+question.id} checked={answers[q.id]?.[question.id]===option} onChange={()=>setAnswers(p=>({...p,[q.id]:{...p[q.id],[question.id]:option}}))}/>{option}</label>)}</fieldset>)}<button className="primary" onClick={()=>submitQuiz(q)} disabled={busy}>Submit quiz</button>{quizResults[q.id]&&<section className="learning-callout" role="status"><b>Attempt feedback: {quizResults[q.id].score} / {quizResults[q.id].totalPoints}</b>{quizResults[q.id].answers.slice().sort((a,b)=>a.question.position-b.question.position).map((answer,index)=><p key={answer.id}><strong>{answer.isCorrect?'Correct':'Review'} · {index+1}. {answer.question.prompt}</strong><br/>Your answer: {answer.answer}<br/>Correct answer: {answer.question.correctAnswer}<br/>{answer.question.explanation}</p>)}</section>}</article>)}
    {group.assignments.map(a=><article className="panel" key={a.id} style={{marginBottom:12}}><div className="panel-title">{a.title}<span>Assignment · {a.maxPoints} points</span></div><p>{a.instructions}</p>{a.dueAt&&<p className="muted">Due {new Date(a.dueAt).toLocaleString()}</p>}<textarea value={drafts[a.id]||''} onChange={e=>setDrafts(p=>({...p,[a.id]:e.target.value}))} placeholder="Write your assignment response here (optional when attaching a file)…" maxLength={50000}/><label className="assignment-attachment-picker">Attach files (PDF, TXT, CSV, JPG, PNG, DOCX, XLSX · up to 20 MB each)<input type="file" multiple accept=".pdf,.txt,.csv,.jpg,.jpeg,.png,.docx,.xlsx" disabled={busy||(assignmentFiles[a.id]||[]).length>=5} onChange={e=>{uploadAssignmentFiles(a,e.target.files);e.target.value='';}}/></label>{(assignmentFiles[a.id]||[]).map(file=><div className="assignment-file" key={file.id}><span>{file.fileName}</span><small>{(file.sizeBytes/1024).toFixed(1)} KB</small></div>)}<button className="primary" onClick={()=>submitAssignment(a)} disabled={busy}>Submit assignment</button></article>)}
   </section>))}
  </>}
 </div>;
}

export default App;
function Certificates({apiBase,courseProgress}){
 const [certificates,setCertificates]=useState([]);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const token=localStorage.getItem('nova_token');
 const load=async()=>{
  const r=await fetch(apiBase+'/api/me/certificates',{headers:{Authorization:'Bearer '+token}});
  const j=await r.json();if(!r.ok)throw Error(j.error||'Could not load certificates.');
  setCertificates(j.certificates||[]);
 };
 useEffect(()=>{load().catch(e=>setMessage(e.message));},[]);
 const issue=async course=>{
  setBusy(true);setMessage('');
  try{
   const r=await fetch(apiBase+'/api/courses/'+course.slug+'/certificate',{method:'POST',headers:{Authorization:'Bearer '+token}});
   const j=await r.json();if(!r.ok)throw Error(j.error||'Certificate request failed.');
   setMessage('Certificate issued successfully.');await load();
  }catch(e){setMessage(e.message||'Certificate request failed.');}
  finally{setBusy(false);}
 };
 return <section className="panel" style={{marginTop:18}}><div className="panel-title">Course certificates <span>{certificates.length} issued</span></div>
  {courseProgress.filter(course=>course.totalLessons>0&&course.completedLessons===course.totalLessons&&!certificates.some(c=>c.course.slug===course.slug)).map(course=><div className="admin-course" key={course.courseId}><div><b>{course.title}</b><span>All published lessons completed</span></div><button className="secondary" disabled={busy} onClick={()=>issue(course)}>Issue certificate</button></div>)}
  {certificates.map(c=><div className="admin-course" key={c.id}><div><b>{c.course.title}</b><span>{c.certificateNumber} · Issued {new Date(c.issuedAt).toLocaleDateString()}</span><a href={apiBase+'/api/certificates/'+encodeURIComponent(c.certificateNumber)+'/verify'} target="_blank" rel="noreferrer">Verify certificate ↗</a></div></div>)}
  {message&&<p className="feedback" role="status">{message}</p>}
  {!certificates.length&&courseProgress.every(course=>course.completedLessons!==course.totalLessons)&&<p className="muted">Complete every published lesson in a programme to become eligible for its certificate.</p>}
 </section>;
}

function SecureFiles({apiBase}){
 const [files,setFiles]=useState([]);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const token=localStorage.getItem('nova_token');
 const headers={Authorization:'Bearer '+token};
 const load=async()=>{
  const r=await fetch(apiBase+'/api/files',{headers});
  const j=await r.json();if(!r.ok)throw Error(j.error||'Could not list files.');
  setFiles(j.assets||[]);
 };
 useEffect(()=>{load().catch(e=>setMessage(e.message));},[]);
 const upload=async file=>{
  if(!file)return;
  setBusy(true);setMessage('');
  let assetId=null;
  try{
   const created=await fetch(apiBase+'/api/files',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify({fileName:file.name,contentType:file.type,sizeBytes:file.size})});
   const record=await created.json();if(!created.ok)throw Error(record.error||'Could not register file.');
   assetId=record.asset.id;
   const uploaded=await fetch(apiBase+'/api/files/'+assetId+'/content',{method:'PUT',headers:{...headers,'Content-Type':'application/octet-stream'},body:file});
   const uploadResult=await uploaded.json();if(!uploaded.ok)throw Error(uploadResult.error||'Private file upload failed.');
   setMessage('File uploaded and verified in private storage.');await load();
  }catch(e){
   if(assetId)await fetch(apiBase+'/api/files/'+assetId,{method:'DELETE',headers}).catch(()=>{});
   setMessage(e.message||'Upload failed.');
  }finally{setBusy(false);}
 };
 const download=async file=>{
  setBusy(true);setMessage('');
  try{
   const r=await fetch(apiBase+'/api/files/'+file.id+'/content',{headers});if(!r.ok){const info=await r.json();throw Error(info.error||'Private storage could not return this file.');}
   const blob=await r.blob();const href=URL.createObjectURL(blob);const a=document.createElement('a');a.href=href;a.download=file.fileName;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
  }catch(e){setMessage(e.message||'Download failed.');}
  finally{setBusy(false);}
 };
 const remove=async file=>{
  setBusy(true);setMessage('');
  try{
   const r=await fetch(apiBase+'/api/files/'+file.id,{method:'DELETE',headers});
   if(!r.ok){const j=await r.json();throw Error(j.error||'Could not delete file.');}
   setMessage('File deleted from private storage.');await load();
  }catch(e){setMessage(e.message||'Delete failed.');}
  finally{setBusy(false);}
 };
 return <section className="panel" style={{marginTop:18}}><div className="panel-title">Private files <span>Up to 20 MB each</span></div><p className="muted">Upload assignment documents and learning materials. Files are private to your account; uploads are verified in storage before they are treated as successful. Supported types: PDF, TXT, CSV, JPG, PNG, DOCX and XLSX.</p><label>Choose a file<input type="file" accept=".pdf,.txt,.csv,.jpg,.jpeg,.png,.docx,.xlsx" disabled={busy} onChange={e=>upload(e.target.files?.[0])}/></label>{busy&&<p className="muted">Processing file…</p>}{message&&<p className="feedback" role="status">{message}</p>}{files.map(file=><div className="admin-course" key={file.id}><div><b>{file.fileName}</b><span>{file.contentType} · {(file.sizeBytes/1024).toFixed(1)} KB · {new Date(file.createdAt).toLocaleDateString()}</span></div><div className="button-row"><button className="secondary" onClick={()=>download(file)} disabled={busy}>Download</button><button className="secondary" onClick={()=>remove(file)} disabled={busy}>Delete</button></div></div>)}{!files.length&&!busy&&<p className="muted">No private files uploaded yet.</p>}</section>;
}

function AdminConsole({apiBase}){
 const [users,setUsers]=useState([]);
 const [events,setEvents]=useState([]);
 const [query,setQuery]=useState('');
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const token=localStorage.getItem('nova_token');
 const load=async()=>{
  setBusy(true);setMessage('');
  try{
   const headers={Authorization:'Bearer '+token};
   const allUsers=[];
   let cursor=null;
   do{
    const params=new URLSearchParams({limit:'100'});
    if(query.trim())params.set('q',query.trim());
    if(cursor)params.set('cursor',cursor);
    const response=await fetch(apiBase+'/api/admin/users?'+params.toString(),{headers});
    const payload=await response.json();
    if(!response.ok)throw Error(payload.error||'Could not load users.');
    allUsers.push(...(payload.users||[]));
    cursor=payload.nextCursor||null;
   }while(cursor);
   const auditResponse=await fetch(apiBase+'/api/admin/audit-events?limit=50',{headers});
   const auditPayload=await auditResponse.json();
   if(!auditResponse.ok)throw Error(auditPayload.error||'Could not load audit events.');
   setUsers(allUsers);setEvents(auditPayload.events||[]);
  }catch(error){setMessage(error.message||'Administrator data could not be loaded.');}
  finally{setBusy(false);}
 };
 useEffect(()=>{load();},[]);
 const changeRole=async(userId,role)=>{
  setBusy(true);setMessage('');
  try{
   const r=await fetch(apiBase+'/api/admin/users/'+userId+'/role',{method:'PATCH',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({role})});
   const j=await r.json();if(!r.ok)throw Error(j.error||'Role update failed.');
   setMessage('Account role updated.');await load();
  }catch(error){setMessage(error.message||'Role update failed.');setBusy(false);}
 };
 return <div className="admin-console">
  <div className="page-intro"><div className="eyebrow">RESTRICTED ADMINISTRATION</div><h1>Admin console</h1><p>Manage account roles, allocate instructors to academic programmes and review recent platform audit events. Instructor access is restricted to assigned programmes by the API.</p></div>
  {message&&<div className="feedback" role="status">{message}</div>}
  <section className="panel"><div className="panel-title">User accounts <span>{users.length} shown</span></div><div className="search-row"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name or email"/><button className="secondary" onClick={load} disabled={busy}>Search / refresh</button></div>
   {users.map(user=><div className="admin-course" key={user.id}><div><b>{user.name}</b><span>{user.email} · {user.emailVerifiedAt?'Email verified':'Email not verified'} · Joined {new Date(user.createdAt).toLocaleDateString()}</span></div><select aria-label={'Role for '+user.email} value={user.role} onChange={e=>changeRole(user.id,e.target.value)} disabled={busy}><option value="LEARNER">Learner</option><option value="INSTRUCTOR">Instructor</option><option value="ADMIN">Administrator</option></select></div>)}
   {!users.length&&!busy&&<p className="muted">No accounts match this search.</p>}
  </section>
  <CourseInstructorAssignments apiBase={apiBase}/>
  <EnrollmentManagement apiBase={apiBase}/>
  <Admissions apiBase={apiBase} admin/>
  <AdmissionAppeals apiBase={apiBase}/>
  <AdminSupportQueue apiBase={apiBase}/>
  <section className="panel" style={{marginTop:18}}><div className="panel-title">Recent audit events <span>{events.length} shown</span></div>
   {events.map(event=><div className="admin-course" key={event.id}><div><b>{event.action} · {event.entity}</b><span>{event.actor?.name||'System'} · {new Date(event.createdAt).toLocaleString()}</span>{event.entity==='SupportRequest'&&event.metadata&&<div className="support-ticket-detail"><strong>{event.metadata.category} · {event.metadata.subject}</strong><p>{event.metadata.message}</p><small>Ticket {event.entityId||''} · {event.actor?.email||''}</small></div>}</div><small>{event.entityId||''}</small></div>)}
   {!events.length&&!busy&&<p className="muted">No audit events recorded yet.</p>}
  </section>
 </div>;
}

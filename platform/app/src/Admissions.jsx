import React,{useEffect,useState} from 'react';

const faculties=["Computer Science","Mathematics","Physics","Engineering","Chemistry","Biology","Arts & Humanities","Social Sciences","Business & Management"];
const labelStatus={SUBMITTED:"Submitted · awaiting review",REVIEWING:"Under review",ACCEPTED:"Accepted · Year 1 enrolment activated",DECLINED:"Not accepted",WITHDRAWN:"Withdrawn"};

export default function Admissions({apiBase,admin=false}){
 const token=localStorage.getItem('nova_token');
 const [applications,setApplications]=useState([]);
 const [form,setForm]=useState({discipline:"Computer Science",personalStatement:"",priorLearning:"",accessibilityRequest:"",eligibilityAcknowledged:false,privacyAcknowledged:false});
 const [notes,setNotes]=useState({});
 const [decisions,setDecisions]=useState({});
 const [query,setQuery]=useState("");
 const [statusFilter,setStatusFilter]=useState("ALL");
 const [appealWindowDays,setAppealWindowDays]=useState(30);
 const [appealGrounds,setAppealGrounds]=useState({});
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [error,setError]=useState("");
 const load=async()=>{
  setBusy(true);setError("");
  try{
   const path=admin?"/api/admin/admissions?limit=100"+(query?"&q="+encodeURIComponent(query):"")+(statusFilter!=="ALL"?"&status="+statusFilter:""):"/api/admissions/me";
   const response=await fetch(apiBase+path,{headers:{Authorization:"Bearer "+token}});
   const data=await response.json();
   if(!response.ok)throw Error(data.error||"Admissions records could not be loaded.");
   setApplications(data.applications||[]);
   if(!admin)setAppealWindowDays(data.appealWindowDays||30);
   setNotes(previous=>{const next={...previous};(data.applications||[]).forEach(item=>{if(next[item.id]===undefined)next[item.id]=item.adminNotes||"";});return next;});
   setDecisions(previous=>{const next={...previous};(data.applications||[]).forEach(item=>{if(next[item.id]===undefined)next[item.id]=item.status==="SUBMITTED"?"REVIEWING":item.status;});return next;});
  }catch(e){setError(e.message||"Admissions service unavailable.");}
  finally{setBusy(false);}
 };
 useEffect(()=>{load();},[]);
 const submit=async event=>{
  event.preventDefault();setBusy(true);setError("");setMessage("");
  try{
   const response=await fetch(apiBase+"/api/admissions/applications",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify(form)});
   const data=await response.json();if(!response.ok)throw Error(data.error||"Application could not be submitted.");
   setForm({discipline:"Computer Science",personalStatement:"",priorLearning:"",accessibilityRequest:"",eligibilityAcknowledged:false,privacyAcknowledged:false});
   setMessage("Your free programme application has been submitted. You can follow its status below.");
   await load();
  }catch(e){setError(e.message||"Application could not be submitted.");}
  finally{setBusy(false);}
 };
 const withdraw=async id=>{
  setBusy(true);setError("");setMessage("");
  try{const response=await fetch(apiBase+"/api/admissions/applications/"+id+"/withdraw",{method:"PATCH",headers:{Authorization:"Bearer "+token}});const data=await response.json();if(!response.ok)throw Error(data.error||"Application could not be withdrawn.");setMessage("Application withdrawn.");await load();}
  catch(e){setError(e.message||"Application could not be withdrawn.");}finally{setBusy(false);}
 };
 const submitAppeal=async item=>{
  setBusy(true);setError("");setMessage("");
  try{
   const response=await fetch(apiBase+"/api/admissions/applications/"+item.id+"/appeal",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({grounds:appealGrounds[item.id]||""})});
   const data=await response.json();if(!response.ok)throw Error(data.error||"Appeal could not be submitted.");
   setMessage("Your appeal has been recorded for separate review. It does not guarantee acceptance.");
   setAppealGrounds(p=>({...p,[item.id]:""}));await load();
  }catch(e){setError(e.message||"Appeal could not be submitted.");}finally{setBusy(false);}
 };
 const review=async item=>{
  setBusy(true);setError("");setMessage("");
  try{const response=await fetch(apiBase+"/api/admin/admissions/"+item.id,{method:"PATCH",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({status:decisions[item.id],adminNotes:notes[item.id]||""})});const data=await response.json();if(!response.ok)throw Error(data.error||"Admissions decision could not be saved.");setMessage(data.enrolledCourseId?"Application accepted; Year 1 enrolment activated.":"Application decision saved.");await load();}
  catch(e){setError(e.message||"Admissions decision could not be saved.");}finally{setBusy(false);}
 };
 if(admin)return <section className="panel admissions-admin" style={{marginTop:18}}>
  <div className="panel-title">Admissions applications <span>{applications.length} shown</span></div>
  <div className="search-row"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search applicant or faculty"/><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} aria-label="Filter admissions status"><option value="ALL">All statuses</option>{Object.keys(labelStatus).map(value=><option key={value} value={value}>{value}</option>)}</select><button className="secondary" onClick={load} disabled={busy}>Refresh</button></div>
  {error&&<p className="api-error" role="alert">{error}</p>}{message&&<p className="feedback" role="status">{message}</p>}
  {applications.map(item=><article className="admin-course admissions-record" key={item.id}>
   <div><b>{item.applicant?.name} · {item.discipline}</b><span>{item.applicant?.email} · Submitted {new Date(item.submittedAt).toLocaleString()}</span><p>{item.personalStatement}</p>{item.priorLearning&&<p><strong>Prior learning:</strong> {item.priorLearning}</p>}{item.accessibilityRequest&&<p><strong>Requested accessibility adjustments:</strong> {item.accessibilityRequest}</p>}<small>Consent recorded: {item.privacyNoticeVersion||"legacy application"}</small><small>Current status: {labelStatus[item.status]||item.status}</small></div>
   <div className="admissions-review-controls"><label>Decision<select value={decisions[item.id]||item.status} onChange={e=>setDecisions(p=>({...p,[item.id]:e.target.value}))} disabled={busy||["DECLINED","WITHDRAWN","ACCEPTED"].includes(item.status)}><option value="REVIEWING">Under review</option><option value="ACCEPTED">Accept</option><option value="DECLINED">Decline</option></select></label><label>Private administrator note<textarea value={notes[item.id]??""} onChange={e=>setNotes(p=>({...p,[item.id]:e.target.value}))} rows="3" disabled={busy||["DECLINED","WITHDRAWN"].includes(item.status)}/></label><button className="primary" onClick={()=>review(item)} disabled={busy||["DECLINED","WITHDRAWN"].includes(item.status)||decisions[item.id]===item.status&&notes[item.id]===(item.adminNotes||"")}>Save review</button></div>
  </article>)}
  {!applications.length&&!busy&&<p className="muted">No applications match this filter.</p>}
 </section>;
 return <div className="admissions-page">
  <header className="page-intro"><div className="eyebrow">NOVA UNIVERSITY · ADMISSIONS</div><h1>Apply to a faculty</h1><p>Submit a free application to a seven-year learning pathway. An administrator reviews the application. Acceptance activates your Year 1 course enrolment; later progression remains governed by study and assessment requirements.</p></header>
  <section className="panel"><div className="eyebrow">NO APPLICATION FEE</div><h2>Programme application</h2><p className="muted">There is no application fee or fixed cohort seat cap for Nova's self-paced pathways. Prior qualifications and prior learning are not required to submit an application. Applications are reviewed by an administrator; no paid software or personal laptop is an entry requirement.</p><p className="api-footnote">Nova is an independent, non-accredited learning platform. Acceptance provides access to its published learning pathway; it does not award an accredited degree, transfer credit, professional licence or guaranteed employment.</p><p className="muted">Privacy notice (version 2026-12-14-v1): Nova stores your account name and email, selected faculty, statement, optional prior learning/accessibility request, review outcome and audit timestamps. Administrators use this information to assess applications, activate enrolment and protect the service. It is not used for advertising or sold. Request access or correction through Support. Records may be retained for academic, security and audit needs.</p>
   {error&&<p className="api-error" role="alert">{error}</p>}{message&&<p className="feedback" role="status">{message}</p>}
   <form onSubmit={submit}>
    <label htmlFor="admissions-faculty">Faculty</label><select id="admissions-faculty" value={form.discipline} onChange={e=>setForm(p=>({...p,discipline:e.target.value}))} disabled={busy}>{faculties.map(name=><option key={name}>{name}</option>)}</select>
    <label htmlFor="admissions-statement">Why do you want to study this faculty? (100–5,000 characters)</label><textarea id="admissions-statement" rows="6" maxLength="5000" minLength="100" value={form.personalStatement} onChange={e=>setForm(p=>({...p,personalStatement:e.target.value}))} placeholder="Describe your interests, learning goals and the questions or problems you hope to explore." required/>
    <label htmlFor="admissions-prior-learning">Relevant prior learning (optional)</label><textarea id="admissions-prior-learning" rows="3" maxLength="2000" value={form.priorLearning} onChange={e=>setForm(p=>({...p,priorLearning:e.target.value}))} placeholder="You may describe relevant study, work, projects or independent learning."/>
    <label htmlFor="admissions-accessibility">Accessibility or learning adjustments (optional)</label><textarea id="admissions-accessibility" rows="3" maxLength="1000" value={form.accessibilityRequest} onChange={e=>setForm(p=>({...p,accessibilityRequest:e.target.value}))} placeholder="Describe the adjustment that would help you access learning. Please do not include a medical diagnosis."/>
    <label className="checkbox-label"><input type="checkbox" checked={form.eligibilityAcknowledged} onChange={e=>setForm(p=>({...p,eligibilityAcknowledged:e.target.checked}))} required/> I understand this is a free, self-paced, non-accredited learning pathway; prior learning is optional and admission is reviewed by Nova.</label>
    <label className="checkbox-label"><input type="checkbox" checked={form.privacyAcknowledged} onChange={e=>setForm(p=>({...p,privacyAcknowledged:e.target.checked}))} required/> I have read the privacy notice and agree that Nova may process the application information described above for admissions, enrolment, security and audit.</label>
    <p className="muted">{form.personalStatement.trim().length}/5,000 characters · minimum 100. Both acknowledgements are required.</p>
    <button className="primary" type="submit" disabled={busy||form.personalStatement.trim().length<100||!form.eligibilityAcknowledged||!form.privacyAcknowledged}>{busy?"Submitting…":"Submit free application"}</button>
   </form>
  </section>
  <section className="panel"><div className="panel-title">My applications <span>{applications.length} records</span></div>{applications.map(item=><article className="saved-note" key={item.id}><b>{item.discipline} · {labelStatus[item.status]||item.status}</b><span>Submitted {new Date(item.submittedAt).toLocaleDateString()}</span>{item.personalStatement&&<p>{item.personalStatement}</p>}{item.appeal?<div className="appeal-record"><strong>Appeal: {item.appeal.status}</strong><p>{item.appeal.grounds}</p>{item.appeal.decisionNote&&<p><strong>Appeal decision:</strong> {item.appeal.decisionNote}</p>}</div>:item.status==="DECLINED"&&(()=>{const deadline=new Date(new Date(item.reviewedAt||item.updatedAt).getTime()+appealWindowDays*86400000);return Date.now()<=deadline.getTime()?<div className="appeal-form"><strong>Appeal available until {deadline.toLocaleDateString()}</strong><p className="muted">You may submit one appeal explaining a procedural error or relevant new information. An appeal is reviewed separately and does not guarantee acceptance.</p><textarea rows="4" minLength="100" maxLength="4000" value={appealGrounds[item.id]||""} onChange={e=>setAppealGrounds(p=>({...p,[item.id]:e.target.value}))} placeholder="Explain the grounds for your appeal (100–4,000 characters)."/><button className="secondary" onClick={()=>submitAppeal(item)} disabled={busy||(appealGrounds[item.id]||"").trim().length<100}>Submit appeal</button></div>:<p className="muted">The {appealWindowDays}-day appeal period has expired.</p>;})()}{["SUBMITTED","REVIEWING"].includes(item.status)&&<button className="text-button" onClick={()=>withdraw(item.id)} disabled={busy}>Withdraw application</button>}</article>)}{!applications.length&&!busy&&<p className="muted">You have not submitted a programme application yet.</p>}</section>
 </div>;
}

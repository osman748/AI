import React, {useEffect,useState} from 'react';

export default function CourseResourceManager({apiBase,onChange}){
 const token=localStorage.getItem('nova_token')||'';
 const [courses,setCourses]=useState([]);
 const [courseId,setCourseId]=useState('');
 const [resources,setResources]=useState([]);
 const [form,setForm]=useState({title:'',description:'',url:'',kind:'Textbook / courseware',access:'Open access',note:'',published:false});
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const authHeaders={Authorization:'Bearer '+token};
 const jsonHeaders={...authHeaders,'Content-Type':'application/json'};
 const loadCourses=async()=>{
  const response=await fetch(apiBase+'/api/instructor/courses',{headers:authHeaders});
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'Could not load instructor programmes.');
  setCourses(data.courses||[]);
  if(!courseId&&data.courses?.length)setCourseId(data.courses[0].id);
 };
 const loadResources=async id=>{
  if(!id){setResources([]);return;}
  const response=await fetch(apiBase+'/api/instructor/courses/'+encodeURIComponent(id)+'/resources',{headers:authHeaders});
  const data=await response.json();
  if(!response.ok)throw Error(data.error||'Could not load course resources.');
  setResources(data.resources||[]);
 };
 useEffect(()=>{loadCourses().catch(error=>setMessage(error.message));},[]);
 useEffect(()=>{loadResources(courseId).catch(error=>setMessage(error.message));},[courseId]);
 const create=async event=>{
  event.preventDefault();
  setBusy(true);setMessage('');
  try{
   const response=await fetch(apiBase+'/api/instructor/courses/'+encodeURIComponent(courseId)+'/resources',{method:'POST',headers:jsonHeaders,body:JSON.stringify(form)});
   const data=await response.json();
   if(!response.ok)throw Error(data.error||'Could not save course resource.');
   setForm({title:'',description:'',url:'',kind:'Textbook / courseware',access:'Open access',note:'',published:false});
   await loadResources(courseId);
   onChange?.();
   setMessage(data.resource.published?'Resource published to the course.':'Resource saved as a draft.');
  }catch(error){setMessage(error.message||'Resource save failed.');}
  finally{setBusy(false);}
 };
 const update=async(resource,changes)=>{
  setBusy(true);setMessage('');
  try{
   const response=await fetch(apiBase+'/api/instructor/resources/'+encodeURIComponent(resource.id),{method:'PATCH',headers:jsonHeaders,body:JSON.stringify(changes)});
   const data=await response.json();
   if(!response.ok)throw Error(data.error||'Could not update resource.');
   await loadResources(courseId);onChange?.();setMessage('Course resource updated.');
  }catch(error){setMessage(error.message||'Resource update failed.');}
  finally{setBusy(false);}
 };
 const remove=async resource=>{
  setBusy(true);setMessage('');
  try{
   const response=await fetch(apiBase+'/api/instructor/resources/'+encodeURIComponent(resource.id),{method:'DELETE',headers:authHeaders});
   const data=await response.json();
   if(!response.ok)throw Error(data.error||'Could not delete resource.');
   await loadResources(courseId);onChange?.();setMessage('Course resource deleted.');
  }catch(error){setMessage(error.message||'Resource deletion failed.');}
  finally{setBusy(false);}
 };
 return <section className="panel" style={{marginBottom:18}}>
  <div className="eyebrow">PERSISTENT COURSE RESOURCES</div><h2>Manage course materials</h2>
  <p className="muted">Add textbooks, papers, datasets, software, lectures and practical tools to a specific programme. Draft resources remain private to instructors until published. Only HTTPS links are accepted.</p>
  <label>Programme<select value={courseId} onChange={event=>setCourseId(event.target.value)}><option value="">Choose a programme…</option>{courses.map(course=><option key={course.id} value={course.id}>{course.discipline} · Year {course.year} — {course.title}</option>)}</select></label>
  <form className="authoring-form" onSubmit={create}>
   <label>Resource title<input required minLength="3" maxLength="180" value={form.title} onChange={event=>setForm(p=>({...p,title:event.target.value}))} placeholder="Textbook, article, dataset or software"/></label>
   <label>Description<textarea required minLength="10" maxLength="3000" value={form.description} onChange={event=>setForm(p=>({...p,description:event.target.value}))} placeholder="Explain why this resource supports the programme and which topics it covers."/></label>
   <label>HTTPS resource URL<input required type="url" value={form.url} onChange={event=>setForm(p=>({...p,url:event.target.value}))} placeholder="https://…"/></label>
   <div className="authoring-form"><label>Resource type<input value={form.kind} onChange={event=>setForm(p=>({...p,kind:event.target.value}))}/></label><label>Access conditions<input value={form.access} onChange={event=>setForm(p=>({...p,access:event.target.value}))}/></label></div>
   <label>Edition, licence or usage note<textarea value={form.note} maxLength="2000" onChange={event=>setForm(p=>({...p,note:event.target.value}))} placeholder="Edition, access restrictions, licence and learner guidance."/></label>
   <label><input type="checkbox" checked={form.published} onChange={event=>setForm(p=>({...p,published:event.target.checked}))}/> Publish immediately</label>
   <button className="primary" type="submit" disabled={busy||!courseId||!form.title.trim()||!form.description.trim()||!form.url.startsWith('https://')}>{busy?'Saving…':'Save course resource'}</button>
  </form>
  {message&&<p role="status" className="api-footnote">{message}</p>}
  <div className="section-heading"><div><div className="eyebrow">RESOURCE RECORDS</div><h3>{resources.length} resources for this programme</h3></div><button className="secondary" onClick={()=>loadResources(courseId).catch(error=>setMessage(error.message))} disabled={busy||!courseId}>Refresh</button></div>
  {resources.length?resources.map(resource=><article className="resource-card" key={resource.id}><div className="resource-icon">↗</div><div className="resource-info"><div className="resource-meta">{resource.kind} · {resource.access} · {resource.published?'Published':'Draft'}</div><h3>{resource.title}</h3><p>{resource.description}</p><a href={resource.url} target="_blank" rel="noopener noreferrer">Open resource ↗</a>{resource.note&&<p>{resource.note}</p>}<div className="card-actions"><button className="secondary" disabled={busy} onClick={()=>update(resource,{published:!resource.published})}>{resource.published?'Unpublish':'Publish'}</button><button className="text-button" disabled={busy} onClick={()=>remove(resource)}>Delete</button></div></div></article>):<p className="muted">No instructor-managed resources have been added to this programme yet.</p>}
 </section>;
}

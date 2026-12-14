import React, {useEffect, useState} from 'react';

export default function Forum({apiBase,account}){
 const token=localStorage.getItem('nova_token');
 const headers=token?{Authorization:'Bearer '+token}:{};
 const [categories,setCategories]=useState([]);
 const [selected,setSelected]=useState('');
 const [threads,setThreads]=useState([]);
 const [active,setActive]=useState(null);
 const [replies,setReplies]=useState([]);
 const [search,setSearch]=useState('');
 const [title,setTitle]=useState('');
 const [body,setBody]=useState('');
 const [reply,setReply]=useState('');
 const [message,setMessage]=useState('');
 const [reports,setReports]=useState([]);
 const [myAppeals,setMyAppeals]=useState([]);
 const [appeals,setAppeals]=useState([]);
 const [appealTarget,setAppealTarget]=useState(null);
 const [appealGrounds,setAppealGrounds]=useState("");
 const [policyAccepted,setPolicyAccepted]=useState(false);
 const [policyLoaded,setPolicyLoaded]=useState(false);
 const [policyChecked,setPolicyChecked]=useState(false);
 const [busy,setBusy]=useState(false);
 const isModerator=account?.role==='ADMIN';
 const loadPolicy=async()=>{
  if(!account){setPolicyAccepted(false);setPolicyLoaded(true);return;}
  try{const r=await fetch(apiBase+'/api/forums/policy',{headers});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not load community policy status.');setPolicyAccepted(Boolean(j.accepted));}
  catch(e){setMessage(e.message);setPolicyAccepted(false);}
  finally{setPolicyLoaded(true);}
 };
 const acceptPolicy=async()=>{
  if(!account){setMessage('Sign in before accepting the community code of conduct.');return;}
  setBusy(true);setMessage('');
  try{const r=await fetch(apiBase+'/api/forums/policy/accept',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not record policy acceptance.');setPolicyAccepted(true);setPolicyChecked(false);setMessage('Community code of conduct accepted. You can now post and reply.');}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const loadReports=async()=>{if(!isModerator)return;try{const r=await fetch(apiBase+'/api/forums/moderation/reports',{headers});const j=await r.json();if(r.ok)setReports(j.reports||[]);}catch{}};
 const loadAppeals=async()=>{
  if(!account)return;
  try{const r=await fetch(apiBase+'/api/forums/my-appeals',{headers});const j=await r.json();if(r.ok)setMyAppeals(j.appeals||[]);}catch{}
  if(isModerator){try{const r=await fetch(apiBase+'/api/forums/moderation/appeals?status=PENDING',{headers});const j=await r.json();if(r.ok)setAppeals(j.appeals||[]);}catch{}}
 };
 const resolveReport=async(id,action)=>{try{const r=await fetch(apiBase+'/api/forums/moderation/reports/'+id,{method:'PATCH',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({action,resolution:action==='resolve'?'Reviewed by Nova administrator.':'No conduct breach found after review.'})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not update report.');setMessage('Report '+action+'d.');await loadReports();}catch(e){setMessage(e.message);}};
 const moderateReply=async(id,action)=>{try{const r=await fetch(apiBase+'/api/forums/replies/'+id+'/moderation',{method:'PATCH',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({action})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not moderate reply.');setReplies(p=>p.filter(x=>x.id!==id));setMessage('Reply '+action+'d.');}catch(e){setMessage(e.message);}};
 const loadCategories=async()=>{
  const r=await fetch(apiBase+'/api/forums',{headers});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not load community spaces.');
  setCategories(j.categories||[]);if(!selected&&j.categories?.length)setSelected(j.categories[0].slug);
 };
 const loadThreads=async(slug=selected)=>{
  if(!slug)return;setBusy(true);
  try{const r=await fetch(apiBase+'/api/forums/'+encodeURIComponent(slug)+'/threads?q='+encodeURIComponent(search),{headers});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not load discussions.');setThreads(j.threads||[]);}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const openThread=async(thread)=>{
  setActive(thread);setReplies([]);
  try{const r=await fetch(apiBase+'/api/forums/'+encodeURIComponent(selected)+'/threads/'+thread.id,{headers});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not open discussion.');setActive(j.thread);setReplies(j.thread.replies||[]);}
  catch(e){setMessage(e.message);}
 };
 useEffect(()=>{loadCategories().catch(e=>setMessage(e.message));loadReports();loadAppeals();loadPolicy();},[account?.id]);
 useEffect(()=>{if(selected)loadThreads(selected);},[selected]);
 const createThread=async()=>{
  if(!account){setMessage('Sign in to participate in Nova discussions.');return;}
  if(!policyAccepted){setMessage('Accept the current community code of conduct before posting.');return;}
  if(title.trim().length<5||body.trim().length<10){setMessage('Use a clear title (at least 5 characters) and a question or contribution (at least 10 characters).');return;}
  setBusy(true);setMessage('');
  try{const r=await fetch(apiBase+'/api/forums/'+encodeURIComponent(selected)+'/threads',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({title,body})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not publish discussion.');setTitle('');setBody('');setMessage('Discussion published.');await loadThreads();openThread(j.thread);}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const postReply=async()=>{
  if(!account){setMessage('Sign in to reply.');return;}
  if(!policyAccepted){setMessage('Accept the current community code of conduct before replying.');return;}
  if(reply.trim().length<2){setMessage('Write a reply before posting.');return;}
  setBusy(true);setMessage('');
  try{const r=await fetch(apiBase+'/api/forums/'+encodeURIComponent(selected)+'/threads/'+active.id+'/replies',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({body:reply})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not post reply.');setReply('');setReplies(p=>[...p,j.reply]);setMessage('Reply posted.');}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const report=async(type,id)=>{
  if(!account){setMessage('Sign in to report content.');return;}
  const reason=window.prompt('Briefly explain why this content should be reviewed (do not include private information):');
  if(!reason)return;
  try{const r=await fetch(apiBase+'/api/forums/reports',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({targetType:type,targetId:id,reason})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not submit report.');setMessage('Report submitted privately to moderators.');}
  catch(e){setMessage(e.message);}
 };
 const hasAppeal=(type,id)=>myAppeals.some(item=>type==='THREAD'?item.thread?.id===id:item.reply?.id===id);
 const submitAppeal=async()=>{
  if(!appealTarget)return;
  if(appealGrounds.trim().length<100){setMessage('Explain the grounds for appeal in at least 100 characters.');return;}
  setBusy(true);setMessage('');
  try{const r=await fetch(apiBase+'/api/forums/appeals',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({targetType:appealTarget.type,targetId:appealTarget.id,grounds:appealGrounds})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not submit appeal.');setAppealTarget(null);setAppealGrounds('');setMessage('Your appeal has been submitted for administrator review.');await loadAppeals();if(active)await openThread(active);}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const decideAppeal=async(appeal,status)=>{
  const decisionNote=window.prompt('Provide a reasoned appeal decision (at least 50 characters).');
  if(!decisionNote)return;
  if(decisionNote.trim().length<50){setMessage('The decision note must contain at least 50 characters.');return;}
  setBusy(true);setMessage('');
  try{const r=await fetch(apiBase+'/api/forums/moderation/appeals/'+appeal.id,{method:'PATCH',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({status,decisionNote})});const j=await r.json();if(!r.ok)throw Error(j.error||'Could not decide appeal.');setMessage(j.restored?'Appeal overturned; the content has been restored.':'Appeal upheld; the content remains hidden.');await loadAppeals();await loadThreads();if(active)await openThread(active);}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 const moderate=async(action)=>{
  if(!active)return;
  setBusy(true);setMessage('');
  try{const r=await fetch(apiBase+'/api/forums/threads/'+active.id+'/moderation',{method:'PATCH',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({action})});const j=await r.json();if(!r.ok)throw Error(j.error||'Moderation action failed.');setActive(j.thread);await loadThreads();}
  catch(e){setMessage(e.message);}finally{setBusy(false);}
 };
 return <div className="community-page">
  <div className="page-intro"><div className="eyebrow">NOVA KNOWLEDGE COMMONS</div><h1>Community & discussions</h1><p>Learning is interactive. Ask questions, share evidence, form study groups and learn across disciplines. Respectful disagreement is welcome; personal attacks are not.</p></div>
  <section className="panel community-charter"><b>Community standard</b><p>Be courteous. Critique ideas, not people. No harassment, hate, threats, doxxing, spam, impersonation, plagiarism, contract cheating or pirated materials. Cite sources, respect privacy and copyright, and report harmful posts instead of retaliating. Moderation is proportionate and appealable.</p><a href="https://github.com/osman748/AI/blob/main/docs/community/FORUM-CHARTER-AND-MODERATION.md" target="_blank" rel="noopener noreferrer">Read the full forum charter ↗</a></section>
  {policyLoaded&&!policyAccepted&&<section className="panel community-policy-accept"><div className="panel-title">Accept the Nova Community Code of Conduct</div><p>Before creating discussions or replies, every learner and faculty member must review and accept the current community rules. Your acceptance is recorded against the policy version and can be renewed when the rules change.</p><a href="https://github.com/osman748/AI/blob/main/docs/community/FORUM-CHARTER-AND-MODERATION.md" target="_blank" rel="noopener noreferrer">Read the complete code of conduct and moderation policy ↗</a>{account?<label className="community-policy-check"><input type="checkbox" checked={policyChecked} onChange={e=>setPolicyChecked(e.target.checked)}/> I have read and agree to follow Nova's community code of conduct.</label>:<p className="muted">Sign in to accept the policy and participate.</p>}<button className="primary" disabled={!account||!policyChecked||busy} onClick={acceptPolicy}>Accept and continue</button></section>}
  {message&&<p className="feedback" role="status">{message}</p>}
  {isModerator&&<section className="panel" style={{marginBottom:18}}><div className="panel-title">Moderation queue <span>{reports.length} open reports</span></div>{reports.map(report=><article className="community-reply" key={report.id}><b>{report.targetType} report</b><p>{report.reason}</p><small>Reported by {report.reporter?.name||'Nova member'} · {new Date(report.createdAt).toLocaleString()}</small>{report.thread&&<p>Thread: {report.thread.title} — {report.thread.body.slice(0,240)}</p>}{report.reply&&<p>Reply in {report.reply.thread?.title||'discussion'}: {report.reply.body.slice(0,240)}</p>}<div className="community-actions"><button className="secondary" onClick={()=>resolveReport(report.id,'resolve')}>Resolve</button><button className="text-button" onClick={()=>resolveReport(report.id,'dismiss')}>Dismiss</button></div></article>)}{!reports.length&&<p className="muted">No reports are awaiting review.</p>}<div className="panel-title" style={{marginTop:18}}>Appeals against moderation <span>{appeals.length} pending</span></div>{appeals.map(appeal=><article className="community-reply" key={appeal.id}><b>{appeal.appellant.name} · {appeal.targetType} appeal</b><p>{appeal.thread?.title||appeal.reply?.thread?.title||'Discussion'}</p><p>{appeal.grounds}</p><div className="community-actions"><button className="secondary" disabled={busy} onClick={()=>decideAppeal(appeal,'UPHELD')}>Uphold</button><button className="secondary" disabled={busy} onClick={()=>decideAppeal(appeal,'OVERTURNED')}>Overturn and restore</button></div></article>)}{!appeals.length&&<p className="muted">No moderation appeals are awaiting review.</p>}</section>}
  {myAppeals.length>0&&<section className="panel community-my-appeals" style={{marginBottom:18}}><div className="panel-title">My moderation appeals <span>{myAppeals.length}</span></div>{myAppeals.map(item=><article className="community-reply" key={item.id}><b>{item.targetType} · {item.status}</b><p>{item.thread?.title||item.reply?.thread?.title||'Discussion content'}</p><p>{item.grounds}</p>{item.decisionNote&&<p><strong>Moderator decision:</strong> {item.decisionNote}</p>}</article>)}</section>}
  <div className="community-layout">
   <aside className="panel community-spaces"><div className="panel-title">Discussion spaces <span>{categories.length}</span></div>{categories.map(c=><button key={c.slug} className={'community-space '+(selected===c.slug?'selected':'')} onClick={()=>{setSelected(c.slug);setActive(null);}}><b>{c.name}</b><small>{c.description}</small><small>{c._count?.threads||0} discussions</small></button>)}</aside>
   <section className="community-main">
    {active?<section className="panel"><button className="text-button" onClick={()=>setActive(null)}>← Back to discussions</button><div className="panel-title">{active.title}<span>{active.author?.name} · {new Date(active.createdAt).toLocaleString()}</span></div><p className="community-post-body">{active.body}</p>{active.status==='HIDDEN'&&<div className="appeal-banner"><strong>This discussion is hidden by a moderator.</strong><p>Only you and moderators can see it.</p>{active.author?.id===account?.id&&(hasAppeal('THREAD',active.id)?<small>An appeal has already been submitted for this discussion.</small>:<button className="secondary" onClick={()=>setAppealTarget({type:'THREAD',id:active.id})}>Appeal this decision</button>)}</div>}<div className="community-actions"><button className="text-button" onClick={()=>report('THREAD',active.id)}>Report post</button>{isModerator&&<><button className="secondary" onClick={()=>moderate('pin')}>{active.pinned?'Unpin':'Pin'}</button><button className="secondary" onClick={()=>moderate('lock')}>{active.locked?'Unlock':'Lock'}</button><button className="secondary" onClick={()=>moderate('hide')}>Hide</button></>}</div><h3>Replies ({replies.length})</h3>{replies.map(r=><article className="community-reply" key={r.id}><b>{r.author?.name||'Nova member'}</b><small>{new Date(r.createdAt).toLocaleString()}</small><p>{r.body}</p>{r.status==='HIDDEN'&&<div className="appeal-banner"><strong>This reply is hidden by a moderator.</strong>{r.author?.id===account?.id&&(hasAppeal('REPLY',r.id)?<small>An appeal has already been submitted for this reply.</small>:<button className="secondary" onClick={()=>setAppealTarget({type:'REPLY',id:r.id})}>Appeal this decision</button>)}</div>}<button className="text-button" onClick={()=>report('REPLY',r.id)}>Report reply</button>{isModerator&&<button className="text-button" onClick={()=>moderateReply(r.id,'hide')}>Hide reply</button>}</article>)}{appealTarget&&<div className="community-compose appeal-compose"><b>Appeal moderation decision</b><p className="muted">Explain why the content should be restored. Appeals are reviewed by an administrator; a decision will be recorded in your appeal history.</p><textarea rows={5} minLength={100} maxLength={4000} value={appealGrounds} onChange={e=>setAppealGrounds(e.target.value)} placeholder="Describe the context, the rule you believe was misapplied, and any relevant evidence (100–4,000 characters)."/><div className="community-actions"><button className="primary" disabled={busy||appealGrounds.trim().length<100} onClick={submitAppeal}>Submit appeal</button><button className="text-button" onClick={()=>{setAppealTarget(null);setAppealGrounds('');}}>Cancel</button></div></div>}{active.status==='PUBLISHED'&&!active.locked&&policyAccepted?<div className="community-compose"><label>Join the discussion<textarea value={reply} onChange={e=>setReply(e.target.value)} maxLength={10000} placeholder="Respond constructively. Explain your reasoning and cite sources where appropriate."/></label><button className="primary" disabled={busy||!reply.trim()} onClick={postReply}>Post reply</button></div>:active.status!=='PUBLISHED'?<p className="muted">This discussion is hidden by a moderator and cannot receive new replies while under review.</p>:!policyAccepted?<p className="muted">Accept the current community code of conduct above before replying.</p>:<p className="muted">This discussion is locked by a moderator.</p>}</section>
    :<><section className="panel"><div className="panel-title">Discussions <span>{threads.length} shown</span></div><div className="search-controls"><input value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==='Enter'&&loadThreads()} placeholder="Search this discussion space…"/><button className="secondary" onClick={()=>loadThreads()} disabled={busy}>Search</button></div>{threads.map(t=><button className="community-thread" key={t.id} onClick={()=>openThread(t)}><span>{t.pinned?'📌 ':''}{t.title}</span><small>{t.author?.name||'Nova member'} · {new Date(t.createdAt).toLocaleDateString()} · {t._count?.replies||0} replies {t.locked?'· Locked':''} {t.status==='HIDDEN'?'· Hidden by moderator · appeal available':''}</small></button>)}{!threads.length&&!busy&&<p className="muted">No discussions here yet. Start with a thoughtful question or useful explanation.</p>}</section><section className="panel"><div className="panel-title">Start a discussion <span>{account?'Signed in':'Sign in required'}</span></div><label>Discussion title<input value={title} onChange={e=>setTitle(e.target.value)} disabled={!policyAccepted} maxLength={160} placeholder="A clear, specific question or topic"/></label><label>Message<textarea value={body} onChange={e=>setBody(e.target.value)} disabled={!policyAccepted} maxLength={12000} placeholder="Add context, what you have tried, sources consulted and what you would like to understand."/></label><button className="primary" onClick={createThread} disabled={busy||!account||!policyAccepted}>Publish discussion</button></section></>}
   </section>
  </div>
 </div>;
}

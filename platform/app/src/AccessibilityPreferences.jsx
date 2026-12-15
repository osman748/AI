import React, { useEffect, useState } from 'react';

const readPreference=(key,fallback)=>{try{return localStorage.getItem(key)||fallback;}catch{return fallback;}};

export default function AccessibilityPreferences(){
 const [theme,setTheme]=useState(()=>readPreference('nova_theme','light'));
 const [language,setLanguage]=useState(()=>readPreference('nova_interface_language','en'));
 const [reducedMotion,setReducedMotion]=useState(()=>readPreference('nova_reduced_motion','system'));
 useEffect(()=>{document.documentElement.dataset.novaTheme=theme;try{localStorage.setItem('nova_theme',theme);}catch{}},[theme]);
 useEffect(()=>{try{localStorage.setItem('nova_interface_language',language);}catch{}},[language]);
 useEffect(()=>{document.documentElement.dataset.novaMotion=reducedMotion;try{localStorage.setItem('nova_reduced_motion',reducedMotion);}catch{}},[reducedMotion]);
 return <div className="accessibility-page">
  <header className="programme-heading"><div className="eyebrow">NOVA · INCLUSION AND ACCESS</div><h1>Accessibility and preferences</h1><p>Set your preferred appearance and language. These controls save to this browser. The interface language setting records your preference; complete translation of every Nova page is still being developed and reviewed.</p></header>
  <section className="preferences-card">
   <div className="preference-row"><div><h2>Appearance</h2><p>Choose a visual mode that is comfortable to read.</p></div><select aria-label="Appearance theme" value={theme} onChange={e=>setTheme(e.target.value)}><option value="light">Light</option><option value="dark">Dark</option><option value="contrast">High contrast</option></select></div>
   <div className="preference-row"><div><h2>Preferred interface language</h2><p>This records your choice for future localisation. It does not yet translate every page.</p></div><select aria-label="Preferred interface language" value={language} onChange={e=>setLanguage(e.target.value)}><option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option><option value="zh">中文 — Mandarin</option></select></div>
   <div className="preference-row"><div><h2>Motion</h2><p>Reduce interface animation where supported.</p></div><select aria-label="Motion preference" value={reducedMotion} onChange={e=>setReducedMotion(e.target.value)}><option value="system">Follow device setting</option><option value="reduce">Reduce motion</option><option value="full">Allow motion</option></select></div>
  </section>
  <section className="accessibility-info">
   <h2>Accessibility commitments</h2>
   <ul><li>Keyboard navigation, visible focus and screen-reader semantics.</li><li>Captions, transcripts, alternative text and accessible learning documents.</li><li>Low-bandwidth, mobile-first access and downloadable learning materials.</li><li>Accessible assessment alternatives and reasonable accommodations.</li><li>Disability information is sensitive and must be collected only when necessary, with consent and restricted access.</li></ul>
  </section>
  <section className="accessibility-info">
   <h2>Sign-language inclusion</h2>
   <p>Nova intends to develop sign-language learning and access pathways with Deaf educators and local Deaf organisations. Ghanaian Sign Language, British Sign Language, American Sign Language and other national sign languages are distinct languages. No sign-language course is represented as complete until its curriculum and signing have been reviewed by qualified Deaf educators.</p>
  </section>
  <aside className="programme-integrity-note"><b>Current limitation</b><p>These settings are an initial preference control, not a completed accessibility certification. Nova still requires independent accessibility testing with disabled learners and assistive-technology users, including screen readers, keyboard-only navigation, captions, reflow, RTL content and accessible practical-placement workflows.</p></aside>
 </div>;
}

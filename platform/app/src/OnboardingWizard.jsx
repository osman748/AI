import React, { useState } from 'react';

const faculties = ["Undecided", "Computer Science", "Engineering", "Mathematics", "Physics", "Chemistry", "Biology", "Arts & Humanities", "Social Sciences", "Business & Management"];

export default function OnboardingWizard({ apiBase, account, onComplete }) {
  const [form, setForm] = useState({
    intendedFaculty: "Undecided",
    learningGoal: "SKILLS_UPGRADE",
    experienceLevel: "BEGINNER",
    weeklyStudyHours: "5",
    preferredLearningStyle: "MIXED",
    timezone: ""
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const update = (field, value) => setForm(current => ({ ...current, [field]: value }));
  const headers = { "Content-Type": "application/json", Authorization: "Bearer " + localStorage.getItem("nova_token") };

  const save = async () => {
    setBusy(true); setError("");
    try {
      const body = { ...form, weeklyStudyHours: Number(form.weeklyStudyHours) };
      if (!body.timezone) delete body.timezone;
      const response = await fetch(apiBase + "/api/me/profile", { method: "PUT", headers, body: JSON.stringify(body) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save your learning preferences.");
      onComplete(data.profile);
    } catch (cause) {
      setError(cause.message || "Could not save your learning preferences.");
    } finally {
      setBusy(false);
    }
  };

  const skip = async () => {
    setBusy(true); setError("");
    try {
      const response = await fetch(apiBase + "/api/me/onboarding/skip", { method: "POST", headers });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not skip onboarding.");
      onComplete(data.profile);
    } catch (cause) {
      setError(cause.message || "Could not skip onboarding.");
    } finally {
      setBusy(false);
    }
  };

  return <section className="panel onboarding-panel">
    <div className="eyebrow">WELCOME TO NOVA · FIRST-TIME LEARNER SETUP</div>
    <h1>Your learning starting point</h1>
    {account?.name && <p className="muted">Welcome, {account.name}. This short setup is optional and takes about a minute.</p>}
    <p className="muted">Tell Nova what you want to study and how you prefer to learn. These preferences help organise your starting recommendations; they do not restrict access to any faculty or programme.</p>
    <div className="onboarding-grid">
      <label>Faculty or discipline of interest
        <select value={form.intendedFaculty} onChange={event => update("intendedFaculty", event.target.value)}>
          {faculties.map(faculty => <option key={faculty} value={faculty}>{faculty}</option>)}
        </select>
      </label>
      <label>Your main learning goal
        <select value={form.learningGoal} onChange={event => update("learningGoal", event.target.value)}>
          <option value="DEGREE_SUPPORT">Support for university or degree studies</option>
          <option value="CAREER_DEVELOPMENT">Career development or career change</option>
          <option value="RESEARCH">Research and academic inquiry</option>
          <option value="PERSONAL_ENRICHMENT">Personal learning and enrichment</option>
          <option value="SKILLS_UPGRADE">Build or upgrade practical skills</option>
          <option value="OTHER">Another learning goal</option>
        </select>
      </label>
      <label>Your current experience
        <select value={form.experienceLevel} onChange={event => update("experienceLevel", event.target.value)}>
          <option value="BEGINNER">Beginner — starting with the fundamentals</option>
          <option value="INTERMEDIATE">Intermediate — some prior study or practice</option>
          <option value="ADVANCED">Advanced — ready for deeper study and research</option>
        </select>
      </label>
      <label>Study time available each week
        <select value={form.weeklyStudyHours} onChange={event => update("weeklyStudyHours", event.target.value)}>
          {[1,2,3,5,7,10,15,20,25,30,40].map(hours => <option key={hours} value={hours}>{hours} {hours === 1 ? "hour" : "hours"} per week</option>)}
        </select>
      </label>
      <label>How you prefer to learn
        <select value={form.preferredLearningStyle} onChange={event => update("preferredLearningStyle", event.target.value)}>
          <option value="READING">Reading, notes and worked explanations</option>
          <option value="HANDS_ON">Hands-on exercises and practical projects</option>
          <option value="VIDEO">Video and guided demonstrations</option>
          <option value="MIXED">A mixture of reading, practice and demonstrations</option>
        </select>
      </label>
      <label>Time zone (optional)
        <input value={form.timezone} onChange={event => update("timezone", event.target.value)} placeholder="e.g. Africa/Accra"/>
      </label>
    </div>
    {error && <div className="api-error" role="alert">{error}</div>}
    <div className="onboarding-actions">
      <button className="primary" onClick={save} disabled={busy || Number(form.weeklyStudyHours) < 1 || Number(form.weeklyStudyHours) > 40}>{busy ? "Saving…" : "Save my learning preferences"}</button>
      <button className="text-button" onClick={skip} disabled={busy}>Skip for now</button>
    </div>
    <p className="api-footnote">You can explore every faculty regardless of the choices you make here. Nova is an independent learning platform and does not award accredited university degrees.</p>
  </section>;
}

import React, { useEffect, useState } from 'react';

export default function LessonAssessment({ lessonId, apiBase, onUpdate = () => {} }) {
  const [assessment, setAssessment] = useState(null);
  const [mastery, setMastery] = useState(null);
  const [masteryThreshold, setMasteryThreshold] = useState(80);
  const [attempt, setAttempt] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!lessonId) return;
      setLoading(true);
      setAssessment(null);
      setMastery(null);
      setMasteryThreshold(80);
      setAttempt(null);
      setNotice('');
      try {
        const token = localStorage.getItem('nova_token');
        const response = await fetch(apiBase + '/api/lessons/' + encodeURIComponent(lessonId) + '/assessment', {
          headers: { Authorization: 'Bearer ' + token }
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Could not load this lesson assessment.');
        if (!active) return;
        setAssessment(result.assessment);
        setMastery(result.mastery);
        setMasteryThreshold(result.masteryThreshold || 80);
        setAnswers({});
      } catch (error) {
        if (active) setNotice(error.message || 'Could not load this lesson assessment.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [lessonId, apiBase]);

  const submit = async () => {
    if (!assessment) return;
    const questions = assessment.questions || [];
    if (!questions.length || questions.some(question => !answers[question.id])) {
      setNotice('Answer every question before submitting.');
      return;
    }
    setBusy(true);
    setNotice('');
    try {
      const token = localStorage.getItem('nova_token');
      const response = await fetch(apiBase + '/api/quizzes/' + assessment.id + '/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ answers: questions.map(question => ({ questionId: question.id, answer: answers[question.id] })) })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not submit the assessment.');
      setAttempt(result.attempt);
      setMastery(result.mastery || null);
      const percentage = result.attempt.totalPoints > 0 ? Math.floor(result.attempt.score / result.attempt.totalPoints * 100) : 0;
      setNotice(result.mastery
        ? 'Passed: ' + percentage + '%. Lesson mastery has been recorded.'
        : result.passed
          ? 'Passed: ' + percentage + '%. If practical evidence is required, mastery will be recorded after an instructor accepts it.'
          : 'Score: ' + percentage + '%. Review the lesson and try again.');
      onUpdate();
    } catch (error) {
      setNotice(error.message || 'Could not submit the assessment.');
    } finally {
      setBusy(false);
    }
  };

  if (!lessonId || (!loading && !assessment && !notice)) return null;
  return <section className="lesson-assessment-panel" aria-live="polite">
    <h3>Lesson assessment</h3>
    {loading && <p>Loading assessment…</p>}
    
    {assessment && <>
      <p>{assessment.title} · Pass threshold {Math.max(assessment.passingScore || 80, masteryThreshold)}%</p>
      {assessment.questions.map((question, index) => <fieldset className="lesson-question" key={question.id}>
        <legend>{index + 1}. {question.prompt} <small>({question.points} point{question.points === 1 ? '' : 's'})</small></legend>
        {question.options.map(option => <label className="answer-option" key={option}>
          <input type="radio" name={question.id} value={option} checked={answers[question.id] === option} onChange={() => setAnswers(current => ({ ...current, [question.id]: option }))}/>
          <span>{option}</span>
        </label>)}
      </fieldset>)}
      <button className="primary" onClick={submit} disabled={busy || loading}>{busy ? 'Submitting…' : 'Submit lesson assessment'}</button>
      {attempt && <div className="assessment-feedback" role="status">
        <b>Attempt result: {attempt.score}/{attempt.totalPoints}</b>
        {attempt.answers.slice().sort((a, b) => a.question.position - b.question.position).map((answer, index) => <p key={answer.id}>
          <strong>{answer.isCorrect ? 'Correct' : 'Review'} · {index + 1}. {answer.question.prompt}</strong><br/>
          Your answer: {answer.answer}<br/>
          Correct answer: {answer.question.correctAnswer}<br/>
          {answer.question.explanation}
        </p>)}
      </div>}
      {mastery && <p className="feedback" role="status">Mastery recorded · {mastery.assessmentScore}%</p>}
    </>}
    {notice && <p className="feedback" role="status">{notice}</p>}
  </section>;
}

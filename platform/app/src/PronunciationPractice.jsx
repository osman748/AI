import React, { useEffect, useRef, useState } from 'react';

export default function PronunciationPractice({ languageLabel = 'language' }) {
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const [status, setStatus] = useState('idle');
  const [recordingUrl, setRecordingUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => () => {
    try {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') { recorderRef.current.onstop = null; recorderRef.current.stop(); }
    } catch {}
    streamRef.current?.getTracks().forEach(track => track.stop());
    if (recordingUrl) URL.revokeObjectURL(recordingUrl);
  }, [recordingUrl]);

  const startRecording = async () => {
    setError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('This browser does not support in-browser audio recording. You can still complete the lesson using spoken practice without recording.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = event => {
        if (event.data?.size) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (recordingUrl) URL.revokeObjectURL(recordingUrl);
        setRecordingUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
        setStatus('ready');
      };
      recorder.start();
      setStatus('recording');
    } catch (cause) {
      streamRef.current?.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      setStatus('idle');
      setError(cause?.name === 'NotAllowedError'
        ? 'Microphone access was not granted. You can continue without recording.'
        : 'The microphone could not be started. Check browser permissions or continue with unrecorded speaking practice.');
    }
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop();
      setStatus('processing');
    }
  };

  const discardRecording = () => {
    if (recordingUrl) URL.revokeObjectURL(recordingUrl);
    setRecordingUrl('');
    chunksRef.current = [];
    setStatus('idle');
  };

  return (
    <section className="panel pronunciation-practice" aria-labelledby="pronunciation-practice-title">
      <div className="panel-title" id="pronunciation-practice-title">Speaking practice <span>Optional · {languageLabel}</span></div>
      <p>Record a short practice response and replay it. This tool does not score pronunciation, send audio to Nova, or upload recordings. Your recording stays in this browser session only; discard it when finished.</p>
      <div className="pronunciation-controls">
        {status !== 'recording' && <button className="secondary" onClick={startRecording} disabled={status === 'processing'}>Start recording</button>}
        {status === 'recording' && <button className="primary" onClick={stopRecording}>Stop recording</button>}
        {status === 'processing' && <span role="status">Preparing your recording…</span>}
        {status === 'recording' && <span role="status" aria-live="polite">Recording. Speak clearly, then stop.</span>}
      </div>
      {recordingUrl && <div className="pronunciation-playback"><audio controls preload="metadata" src={recordingUrl}>Audio playback is not supported by this browser.</audio><button className="text-button" onClick={discardRecording}>Discard recording</button></div>}
      {error && <p className="api-error" role="alert">{error}</p>}
      <p className="api-footnote">Microphone permission is requested only when you select Start recording. No recording is required to complete the lesson.</p>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

/**
 * Voice recorder using Web Speech API.
 * Compatible with two calling conventions:
 *   - <VoiceRecorder onTranscript={...} onClear={...} hasAnswer={...} />
 *   - <VoiceRecorder setAnswer={...} />
 */
function VoiceRecorder({ onTranscript, setAnswer, onClear, hasAnswer }) {
  const handleTranscript = onTranscript || setAnswer || (() => {});
  const [recording, setRecording] = useState(false);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) setSupported(false);
  }, []);

  const start = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";

    rec.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join(" ");
      handleTranscript(transcript);
    };
    rec.onerror = () => setRecording(false);
    rec.onend = () => setRecording(false);

    rec.start();
    recognitionRef.current = rec;
    setRecording(true);
  };

  const stop = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  if (!supported) {
    return (
      <span className="text-xs text-muted">Voice input not supported in this browser.</span>
    );
  }

  return (
    <div className="row">
      <button
        type="button"
        className={`iv-voice-btn ${recording ? "recording" : "idle"}`}
        onClick={recording ? stop : start}
      >
        {recording ? <Square size={15} /> : <Mic size={15} />}
        {recording ? "Stop Recording" : "Start Recording"}
      </button>
      {hasAnswer && onClear && (
        <button type="button" className="btn btn-ghost" onClick={onClear}>
          Clear
        </button>
      )}
    </div>
  );
}

export default VoiceRecorder;

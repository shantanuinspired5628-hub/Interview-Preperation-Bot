export const speak = (text) => {
  if (!text) return;

  speechSynthesis.cancel();

  const utterance =
    new SpeechSynthesisUtterance(text);

  const voices =
    speechSynthesis.getVoices();

  const preferredVoice =
    voices.find(
      (voice) =>
        voice.name.includes("Google") ||
        voice.name.includes("Microsoft")
    );

  if (preferredVoice) {
    utterance.voice =
      preferredVoice;
  }

  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;

  speechSynthesis.speak(
    utterance
  );
};

/* ==========================
   Stop Speaking
========================== */

export const stopSpeaking =
  () => {
    speechSynthesis.cancel();
  };

/* ==========================
   Replay Question
========================== */

export const replayQuestion =
  (question) => {
    speak(question);
  };
// src/hooks/useVoiceIntro.ts  (your file — unchanged)
import { useCallback, useEffect, useRef, useState } from "react";

type VoiceState = {
  supported: boolean;
  speaking: boolean;
  speak: (text: string) => void;
  stop: () => void;
  toggle: (text: string) => void;
};

export function useVoiceIntro(): VoiceState {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);

  const speak = useCallback((text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find(v => /Samantha|Google US English|Microsoft Aria|Karen/i.test(v.name)) ??
      voices.find(v => v.lang.startsWith("en"));
    if (preferred) u.voice = preferred;

    u.rate = 1;
    u.pitch = 1;
    u.volume = 1;

    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);

    utterRef.current = u;
    window.speechSynthesis.speak(u);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const toggle = useCallback(
    (text: string) => {
      if (speaking) stop();
      else speak(text);
    },
    [speaking, speak, stop],
  );

  return { supported, speaking, speak, stop, toggle };
}
"use client";

import { useEffect, useRef, useState } from "react";
import { SUBJECTS, type LessonPack } from "@/lib/schema";

const EXAMPLES: Array<{ topic: string; classLevel: number; subject: (typeof SUBJECTS)[number] }> = [
  { topic: "The French Revolution", classLevel: 8, subject: "Social Science" },
  { topic: "Photosynthesis", classLevel: 7, subject: "Science" },
  { topic: "Fractions and decimals", classLevel: 6, subject: "Mathematics" },
  { topic: "The water cycle", classLevel: 6, subject: "Science" },
];

const PROGRESS = [
  "Chalking the board slides…",
  "Writing the worksheet…",
  "Setting the quiz questions…",
  "Checking the answer key…",
];

export default function Generator({ onPack }: { onPack: (pack: LessonPack) => void }) {
  const [topic, setTopic] = useState("");
  const [classLevel, setClassLevel] = useState(8);
  const [subject, setSubject] = useState<(typeof SUBJECTS)[number]>("Social Science");
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current);
  }, []);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (topic.trim().length < 2) {
      setError("Type a topic first — for example, “The French Revolution”.");
      return;
    }
    setError("");
    setBusy(true);
    setStep(0);
    timer.current = window.setInterval(
      () => setStep((s) => Math.min(s + 1, PROGRESS.length - 1)),
      1400,
    );
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), classLevel, subject, language }),
      });
      const data = (await res.json()) as { pack?: LessonPack; error?: string };
      if (!res.ok || !data.pack) throw new Error(data.error ?? "Generation failed.");
      onPack(data.pack);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      if (timer.current) window.clearInterval(timer.current);
      setBusy(false);
    }
  }

  return (
    <form className="gen-card" onSubmit={generate}>
      <h2>Tomorrow&apos;s lesson, ready tonight</h2>
      <div className="gen-grid">
        <div className="field">
          <label htmlFor="topic">Topic</label>
          <input
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. The French Revolution"
            maxLength={120}
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label htmlFor="classLevel">Class</label>
          <select
            id="classLevel"
            value={classLevel}
            onChange={(e) => setClassLevel(Number(e.target.value))}
          >
            {[6, 7, 8, 9, 10].map((c) => (
              <option key={c} value={c}>
                Class {c}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="subject">Subject</label>
          <select
            id="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value as (typeof SUBJECTS)[number])}
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Language</label>
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              English
            </button>
            <button
              type="button"
              aria-pressed={language === "hi"}
              onClick={() => setLanguage("hi")}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </div>
      <div className="gen-actions">
        <button type="submit" className="btn-primary" disabled={busy}>
          {busy ? "Making your pack…" : "Make my lesson pack"}
        </button>
        {busy && <span className="gen-status" role="status">{PROGRESS[step]}</span>}
        {error && <span className="gen-error" role="alert">{error}</span>}
      </div>
      <div className="chips">
        <span>Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.topic}
            type="button"
            className="chip"
            onClick={() => {
              setTopic(ex.topic);
              setClassLevel(ex.classLevel);
              setSubject(ex.subject);
            }}
          >
            Class {ex.classLevel} · {ex.topic}
          </button>
        ))}
      </div>
    </form>
  );
}

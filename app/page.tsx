"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Generator from "@/components/Generator";
import PackView from "@/components/PackView";
import { EXAMPLE_PACKS } from "@/lib/demo";
import type { LessonPack } from "@/lib/schema";

export default function Home() {
  const [pack, setPack] = useState<LessonPack | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function handlePack(next: LessonPack) {
    setPack(next);
    window.setTimeout(
      () => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
  }

  return (
    <main>
      <div className="wrap">
        <header className="site-header screen-only">
          <Link className="logo" href="/">
            Board<em>Ready</em>
          </Link>
          <p className="header-note">
            Free for teachers · no sign-up · English &amp; हिन्दी
          </p>
        </header>

        <section className="board screen-only">
          <p className="hero-kicker">For the teacher preparing tonight&apos;s lesson —</p>
          <h1 className="hero-title">
            One topic in. A <span className="u">ready-to-teach</span> lesson out.
          </h1>
          <p className="hero-sub">
            Type a topic and class. BoardReady writes your chalkboard slides, a
            printable A4 worksheet, and a 5-question quiz with the answer key —
            editable before you print, shareable with one link.
          </p>
          <ul className="hero-points">
            <li>5–7 board slides</li>
            <li>Printable worksheet</li>
            <li>Quiz + answer key</li>
            <li>Classes 6–10</li>
          </ul>
          <Generator onPack={handlePack} />
        </section>

        {pack && (
          <section className="section" ref={resultRef}>
            <h2 className="section-title screen-only">Your lesson pack is ready ✎</h2>
            <p className="section-sub screen-only">
              Flip the boards, edit any text, then print the worksheet + quiz or
              copy a share link for another teacher.
            </p>
            <PackView key={pack.generatedAt + pack.topic} initialPack={pack} />
          </section>
        )}

        <section className="section">
          <h2 className="section-title screen-only">See a real pack — no sign-up</h2>
          <p className="section-sub screen-only">
            This is a complete Class 8 Social Science pack for “The French
            Revolution”, exactly as a teacher receives it. Try the tabs, the
            answer key, and print preview.
          </p>
          <PackView initialPack={EXAMPLE_PACKS[0]} printable={!pack} />
        </section>

        <section className="section screen-only">
          <h2 className="section-title">How it works</h2>
          <div className="steps">
            <div className="step">
              <div className="num">1</div>
              <h3>Type the topic</h3>
              <p>Topic, class, subject, language. That is the whole form — under a minute, even on a phone.</p>
            </div>
            <div className="step">
              <div className="num">2</div>
              <h3>Edit like a teacher</h3>
              <p>Every slide, question and answer is editable text. Fix a name, drop a question, add your own example.</p>
            </div>
            <div className="step">
              <div className="num">3</div>
              <h3>Print &amp; teach</h3>
              <p>Print the A4 worksheet and quiz, keep the answer key for yourself, share the pack with one link.</p>
            </div>
          </div>
        </section>

        <section className="section screen-only">
          <div className="story">
            <h2>Built for teachers like my mother</h2>
            <p>
              My mother teaches Social Studies. Every evening she prepares the
              next day&apos;s lesson, worksheet and quiz by hand, after a full day
              in the classroom. BoardReady does the first draft of that evening
              work — the board plan, the practice questions, the quiz — so a
              teacher can spend her time teaching, not formatting.
            </p>
            <p>
              It is free, needs no account, and works on the phone already in a
              teacher&apos;s pocket. Print it where printing exists; copy it onto
              the board where it does not.
            </p>
          </div>
        </section>
      </div>

      <footer className="screen-only">
        <div className="wrap">
          <span>BoardReady — board slides, worksheet and quiz from one topic.</span>
          <span>Classes 6–10 · English &amp; Hindi · MIT licensed</span>
        </div>
      </footer>
    </main>
  );
}

import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from "lz-string";
import { lessonPackSchema, type LessonPack } from "./schema";

/**
 * Share links without a database (v1).
 *
 * The whole pack is compressed into the URL itself (/pack/<data>), so a
 * shared link works on any static/Amplify deployment with zero storage
 * cost and no sign-up. Trade-offs, documented in the README: links are
 * long, anyone with the link can read the pack, and a pack cannot be
 * revoked or edited after sharing. A database-backed short ID is the v2
 * upgrade path; the pack schema stays the same.
 */
export function encodePack(pack: LessonPack): string {
  return compressToEncodedURIComponent(JSON.stringify(pack));
}

export function decodePack(data: string): LessonPack | null {
  try {
    const json = decompressFromEncodedURIComponent(data);
    if (!json) return null;
    const parsed = lessonPackSchema.safeParse(JSON.parse(json));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function packToPlainText(pack: LessonPack): string {
  const lines: string[] = [
    `${pack.title}`,
    `Class ${pack.classLevel} · ${pack.subject} · ${pack.language === "hi" ? "Hindi" : "English"}`,
    "",
    "LEARNING OBJECTIVES",
    ...pack.objectives.map((o) => `- ${o}`),
    "",
    "KEY TERMS",
    ...pack.keyTerms.map((k) => `- ${k.term}: ${k.meaning}`),
    "",
    "BOARD SLIDES",
  ];
  pack.slides.forEach((slide, i) => {
    lines.push(`${i + 1}. ${slide.title}`);
    slide.bullets.forEach((b) => lines.push(`   - ${b}`));
    if (slide.boardNote) lines.push(`   (Board note: ${slide.boardNote})`);
  });
  lines.push("", "WORKSHEET", pack.worksheet.instructions);
  pack.worksheet.sections.forEach((section) => {
    lines.push("", section.heading);
    section.questions.forEach((q, i) => lines.push(`${i + 1}. ${q}`));
  });
  lines.push("", "QUIZ");
  pack.quiz.forEach((q, i) => {
    lines.push(`${i + 1}. ${q.question}`);
    q.options.forEach((opt, j) => lines.push(`   ${"ABCD"[j]}. ${opt}`));
  });
  lines.push("", "ANSWER KEY");
  pack.quiz.forEach((q, i) =>
    lines.push(`${i + 1}. ${"ABCD"[q.answerIndex]} — ${q.explanation}`),
  );
  lines.push("", "HOMEWORK", pack.homework);
  return lines.join("\n");
}

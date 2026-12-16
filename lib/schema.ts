import { z } from "zod";

export const SUBJECTS = [
  "Social Science",
  "Science",
  "Mathematics",
  "English",
  "Hindi",
  "Computer Science",
] as const;

export const generateRequestSchema = z.object({
  topic: z.string().trim().min(2).max(120),
  classLevel: z.number().int().min(6).max(10),
  subject: z.enum(SUBJECTS),
  language: z.enum(["en", "hi"]),
});
export type GenerateRequest = z.infer<typeof generateRequestSchema>;

export const slideSchema = z.object({
  title: z.string().min(1).max(90),
  bullets: z.array(z.string().min(1).max(220)).min(2).max(5),
  boardNote: z.string().max(160).optional(),
});

export const quizQuestionSchema = z.object({
  question: z.string().min(1).max(300),
  options: z.array(z.string().min(1).max(160)).length(4),
  answerIndex: z.number().int().min(0).max(3),
  explanation: z.string().min(1).max(300),
});

export const lessonPackSchema = z.object({
  topic: z.string().min(1).max(120),
  classLevel: z.number().int().min(6).max(10),
  subject: z.string().min(1).max(40),
  language: z.enum(["en", "hi"]),
  title: z.string().min(1).max(140),
  objectives: z.array(z.string().min(1).max(200)).min(2).max(4),
  keyTerms: z
    .array(z.object({ term: z.string().min(1).max(60), meaning: z.string().min(1).max(200) }))
    .min(3)
    .max(6),
  slides: z.array(slideSchema).min(5).max(7),
  worksheet: z.object({
    instructions: z.string().min(1).max(300),
    sections: z
      .array(
        z.object({
          heading: z.string().min(1).max(90),
          questions: z.array(z.string().min(1).max(320)).min(2).max(6),
        }),
      )
      .min(3)
      .max(4),
  }),
  quiz: z.array(quizQuestionSchema).length(5),
  homework: z.string().min(1).max(320),
  source: z.enum(["llm", "demo", "demo-fallback"]),
  generatedAt: z.string(),
});
export type LessonPack = z.infer<typeof lessonPackSchema>;
export type Slide = z.infer<typeof slideSchema>;

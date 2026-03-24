import { pgTable, text, integer, boolean, serial, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const gradesTable = pgTable("grades", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  number: integer("number").notNull(),
});

export const subjectsTable = pgTable("subjects", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  gradeId: text("grade_id").notNull().references(() => gradesTable.id),
  color: text("color").notNull(),
  icon: text("icon").notNull(),
});

export const termsTable = pgTable("terms", {
  id: text("id").primaryKey(),
  number: integer("number").notNull(),
  name: text("name").notNull(),
  gradeId: text("grade_id").notNull().references(() => gradesTable.id),
  subjectId: text("subject_id").notNull().references(() => subjectsTable.id),
  topicCount: integer("topic_count").notNull().default(0),
  durationWeeks: integer("duration_weeks").notNull().default(10),
});

export const topicsTable = pgTable("topics", {
  id: text("id").primaryKey(),
  termId: text("term_id").notNull().references(() => termsTable.id),
  name: text("name").notNull(),
  order: integer("order").notNull(),
  summary: text("summary").notNull().default(""),
  keyFormulas: jsonb("key_formulas").notNull().default([]),
  tips: jsonb("tips").notNull().default([]),
  workedExamples: jsonb("worked_examples").notNull().default([]),
});

export const questionsTable = pgTable("questions", {
  id: text("id").primaryKey(),
  topicId: text("topic_id").notNull().references(() => topicsTable.id),
  type: text("type").notNull(), // multiple_choice | short_answer | calculation
  questionText: text("question_text").notNull(),
  options: jsonb("options"),
  correctAnswer: text("correct_answer").notNull(),
  hint: text("hint").notNull().default(""),
  explanation: text("explanation").notNull().default(""),
  marks: integer("marks").notNull().default(2),
  difficulty: text("difficulty").notNull().default("medium"),
  isExamQuestion: boolean("is_exam_question").notNull().default(false),
});

export const progressTable = pgTable("progress", {
  id: serial("id").primaryKey(),
  sessionKey: text("session_key").notNull(),
  gradeId: text("grade_id").notNull(),
  subjectId: text("subject_id").notNull(),
  topicId: text("topic_id"),
  completed: boolean("completed").notNull().default(false),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const examScoresTable = pgTable("exam_scores", {
  id: serial("id").primaryKey(),
  sessionKey: text("session_key").notNull(),
  termId: text("term_id").notNull(),
  score: integer("score").notNull(),
  totalMarks: integer("total_marks").notNull(),
  percentage: integer("percentage").notNull(),
  timeTakenSeconds: integer("time_taken_seconds").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertProgressSchema = createInsertSchema(progressTable).omit({ id: true, updatedAt: true });
export type InsertProgress = z.infer<typeof insertProgressSchema>;
export type Progress = typeof progressTable.$inferSelect;

export const insertExamScoreSchema = createInsertSchema(examScoresTable).omit({ id: true, createdAt: true });
export type InsertExamScore = z.infer<typeof insertExamScoreSchema>;
export type ExamScore = typeof examScoresTable.$inferSelect;

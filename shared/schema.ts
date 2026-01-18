import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  skillLevel: text("skill_level").notNull().default("beginner"),
  focusArea: text("focus_area").notNull().default("dsa"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  skillLevel: true,
  focusArea: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const topicContentSchema = z.object({
  explanation: z.string(),
  commonMistakes: z.array(z.string()),
  keyPoints: z.array(z.string()),
  quizQuestions: z.array(z.object({
    question: z.string(),
    answer: z.string(),
    hints: z.array(z.string()),
  })),
});

export type TopicContent = z.infer<typeof topicContentSchema>;

export const topics = pgTable("topics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  difficulty: text("difficulty").notNull().default("medium"),
  estimatedMinutes: integer("estimated_minutes").notNull().default(15),
  icon: text("icon").notNull().default("book"),
  content: jsonb("content").$type<TopicContent>().notNull(),
});

export const insertTopicSchema = createInsertSchema(topics).omit({
  id: true,
});

export type InsertTopic = z.infer<typeof insertTopicSchema>;
export type Topic = typeof topics.$inferSelect;

export const learningModeSchema = z.enum(["explain", "hint", "quiz", "revise", "challenge"]);
export type LearningMode = z.infer<typeof learningModeSchema>;

export const learningSessions = pgTable("learning_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  topicId: varchar("topic_id").notNull(),
  mode: text("mode").notNull().default("explain"),
  startedAt: timestamp("started_at").notNull().defaultNow(),
  endedAt: timestamp("ended_at"),
  durationSeconds: integer("duration_seconds").default(0),
  hintsUsed: integer("hints_used").default(0),
  questionsAttempted: integer("questions_attempted").default(0),
  correctAnswers: integer("correct_answers").default(0),
});

export const insertSessionSchema = createInsertSchema(learningSessions).omit({
  id: true,
  startedAt: true,
});

export type InsertSession = z.infer<typeof insertSessionSchema>;
export type LearningSession = typeof learningSessions.$inferSelect;

export const progressStatusSchema = z.enum(["not_started", "in_progress", "mastered"]);
export type ProgressStatus = z.infer<typeof progressStatusSchema>;

export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  topicId: varchar("topic_id").notNull().unique(),
  masteryScore: integer("mastery_score").notNull().default(0),
  totalAttempts: integer("total_attempts").notNull().default(0),
  totalCorrect: integer("total_correct").notNull().default(0),
  totalHints: integer("total_hints").notNull().default(0),
  weakAreas: text("weak_areas").array().default([]),
  lastSessionAt: timestamp("last_session_at"),
  status: text("status").notNull().default("not_started"),
});

export const insertProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
});

export type InsertProgress = z.infer<typeof insertProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

export const userStatsSchema = z.object({
  totalTopics: z.number(),
  completedTopics: z.number(),
  avgMastery: z.number(),
  totalSessions: z.number(),
  totalMinutes: z.number(),
  currentStreak: z.number(),
  longestStreak: z.number(),
});

export type UserStats = z.infer<typeof userStatsSchema>;

export const voiceStateSchema = z.enum(["idle", "listening", "thinking", "speaking"]);
export type VoiceState = z.infer<typeof voiceStateSchema>;

export const contentTypeSchema = z.enum(["pdf", "link", "text"]);
export type ContentType = z.infer<typeof contentTypeSchema>;

export const contentStatusSchema = z.enum(["processing", "ready", "failed"]);
export type ContentStatus = z.infer<typeof contentStatusSchema>;

export const userContent = pgTable("user_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  type: text("type").notNull(),
  source: text("source"),
  category: text("category").notNull().default("General"),
  description: text("description"),
  estimatedMinutes: integer("estimated_minutes").notNull().default(15),
  icon: text("icon").notNull().default("book"),
  status: text("status").notNull().default("processing"),
  content: jsonb("content").$type<TopicContent>(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertContentSchema = createInsertSchema(userContent).omit({
  id: true,
  createdAt: true,
  content: true,
  status: true,
});

export type InsertContent = z.infer<typeof insertContentSchema>;
export type UserContent = typeof userContent.$inferSelect;

export const categoryColors: Record<string, string> = {
  "Data Structures": "gradient-primary",
  "Algorithms": "gradient-coral",
  "Programming": "gradient-teal",
  "Business": "gradient-amber",
  "Science": "gradient-pink",
  "General": "gradient-primary",
};

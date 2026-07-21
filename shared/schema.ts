import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  language: varchar("language", { length: 2 }).default("en"),
  totalPoints: integer("total_points").default(0),
  currentStreak: integer("current_streak").default(0),
  level: integer("level").default(1),
  createdAt: timestamp("created_at").defaultNow(),
});

export const soilTests = pgTable("soil_tests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  imageData: text("image_data"),
  location: jsonb("location").$type<{
    latitude: number;
    longitude: number;
    address?: string;
  }>(),
  analysis: jsonb("analysis").$type<{
    colorScore: number;
    textureScore: number;
    organicScore: number;
    overallScore: number;
    recommendations: string[];
  }>(),
  weatherData: jsonb("weather_data").$type<{
    temperature: number;
    humidity: number;
    condition: string;
  }>(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  badgeType: varchar("badge_type").notNull(),
  earnedAt: timestamp("earned_at").defaultNow(),
});

export const questionnaires = pgTable("questionnaires", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  plantType: varchar("plant_type"),
  wateringFrequency: varchar("watering_frequency"),
  soilDescription: text("soil_description"),
  experience: varchar("experience"),
  recommendations: text("recommendations").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertSoilTestSchema = createInsertSchema(soilTests).omit({
  id: true,
  createdAt: true,
});

export const insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true,
  earnedAt: true,
});

export const insertQuestionnaireSchema = createInsertSchema(questionnaires).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertSoilTest = z.infer<typeof insertSoilTestSchema>;
export type SoilTest = typeof soilTests.$inferSelect;
export type InsertAchievement = z.infer<typeof insertAchievementSchema>;
export type Achievement = typeof achievements.$inferSelect;
export type InsertQuestionnaire = z.infer<typeof insertQuestionnaireSchema>;
export type Questionnaire = typeof questionnaires.$inferSelect;

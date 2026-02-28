import { pgTable, text, serial, timestamp, varchar, doublePrecision } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";

export const userSettings = pgTable("user_settings", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull().unique(),
  breadUnitSize: doublePrecision("bread_unit_size").notNull().default(10), // grams of carbs per BU
  carbRatio: doublePrecision("carb_ratio").notNull().default(1), // units of insulin per BU
  insulinSensitivityFactor: doublePrecision("insulin_sensitivity_factor").notNull().default(2), // mmol/L drop per 1 unit of insulin
  targetGlucose: doublePrecision("target_glucose").notNull().default(5.5), // mmol/L
});

export const mealLogs = pgTable("meal_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  foodName: text("food_name").notNull(),
  carbs: doublePrecision("carbs").notNull(),
  breadUnits: doublePrecision("bread_units").notNull(),
  insulinDose: doublePrecision("insulin_dose").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const glucoseLogs = pgTable("glucose_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  glucoseLevel: doublePrecision("glucose_level").notNull(), // mmol/L
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

// Zod Schemas
export const insertUserSettingsSchema = createInsertSchema(userSettings).omit({ id: true, userId: true });
export const insertMealLogSchema = createInsertSchema(mealLogs).omit({ id: true, userId: true, timestamp: true });
export const insertGlucoseLogSchema = createInsertSchema(glucoseLogs).omit({ id: true, userId: true, timestamp: true });

// Types
export type UserSettings = typeof userSettings.$inferSelect;
export type InsertUserSettings = z.infer<typeof insertUserSettingsSchema>;

export type MealLog = typeof mealLogs.$inferSelect;
export type InsertMealLog = z.infer<typeof insertMealLogSchema>;

export type GlucoseLog = typeof glucoseLogs.$inferSelect;
export type InsertGlucoseLog = z.infer<typeof insertGlucoseLogSchema>;

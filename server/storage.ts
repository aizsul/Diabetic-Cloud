import { db } from "./db";
import {
  userSettings, mealLogs, glucoseLogs,
  type UserSettings, type InsertUserSettings,
  type MealLog, type InsertMealLog,
  type GlucoseLog, type InsertGlucoseLog
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUserSettings(userId: string): Promise<UserSettings | undefined>;
  updateUserSettings(userId: string, settings: Partial<InsertUserSettings>): Promise<UserSettings>;
  
  getMealLogs(userId: string): Promise<MealLog[]>;
  createMealLog(userId: string, log: InsertMealLog): Promise<MealLog>;
  
  getGlucoseLogs(userId: string): Promise<GlucoseLog[]>;
  createGlucoseLog(userId: string, log: InsertGlucoseLog): Promise<GlucoseLog>;
}

export class DatabaseStorage implements IStorage {
  async getUserSettings(userId: string): Promise<UserSettings | undefined> {
    const [settings] = await db.select().from(userSettings).where(eq(userSettings.userId, userId));
    return settings;
  }

  async updateUserSettings(userId: string, settings: Partial<InsertUserSettings>): Promise<UserSettings> {
    const [existing] = await db.select().from(userSettings).where(eq(userSettings.userId, userId));
    
    if (!existing) {
      const [newSettings] = await db.insert(userSettings).values({
        userId,
        breadUnitSize: settings.breadUnitSize ?? 10,
        carbRatio: settings.carbRatio ?? 1,
        insulinSensitivityFactor: settings.insulinSensitivityFactor ?? 2,
        targetGlucose: settings.targetGlucose ?? 5.5,
      }).returning();
      return newSettings;
    }

    const [updated] = await db.update(userSettings)
      .set(settings)
      .where(eq(userSettings.userId, userId))
      .returning();
    return updated;
  }

  async getMealLogs(userId: string): Promise<MealLog[]> {
    return await db.select().from(mealLogs).where(eq(mealLogs.userId, userId)).orderBy(desc(mealLogs.timestamp));
  }

  async createMealLog(userId: string, log: InsertMealLog): Promise<MealLog> {
    const [newLog] = await db.insert(mealLogs).values({ ...log, userId }).returning();
    return newLog;
  }

  async getGlucoseLogs(userId: string): Promise<GlucoseLog[]> {
    return await db.select().from(glucoseLogs).where(eq(glucoseLogs.userId, userId)).orderBy(desc(glucoseLogs.timestamp));
  }

  async createGlucoseLog(userId: string, log: InsertGlucoseLog): Promise<GlucoseLog> {
    const [newLog] = await db.insert(glucoseLogs).values({ ...log, userId }).returning();
    return newLog;
  }
}

export const storage = new DatabaseStorage();

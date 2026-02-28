import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  app.get(api.settings.get.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    let settings = await storage.getUserSettings(userId);
    if (!settings) {
      // Return default settings
      settings = await storage.updateUserSettings(userId, {});
    }
    res.json(settings);
  });

  app.put(api.settings.update.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.settings.update.input.parse(req.body);
      const settings = await storage.updateUserSettings(userId, input);
      res.json(settings);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.meals.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const logs = await storage.getMealLogs(userId);
    res.json(logs);
  });

  app.post(api.meals.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.meals.create.input.parse(req.body);
      const log = await storage.createMealLog(userId, input);
      res.status(201).json(log);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.glucose.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const logs = await storage.getGlucoseLogs(userId);
    res.json(logs);
  });

  app.post(api.glucose.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.glucose.create.input.parse(req.body);
      const log = await storage.createGlucoseLog(userId, input);
      res.status(201).json(log);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.prediction.get.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    
    // Simple mock prediction model
    const recentGlucose = await storage.getGlucoseLogs(userId);
    const currentGlucose = recentGlucose.length > 0 ? Number(recentGlucose[0].glucoseLevel) : 5.5;
    
    const recentMeals = await storage.getMealLogs(userId);
    // Rough mock for Active Carbs (from last 2 hours)
    const activeCarbs = recentMeals
      .filter(m => new Date().getTime() - new Date(m.timestamp).getTime() < 2 * 60 * 60 * 1000)
      .reduce((sum, m) => sum + Number(m.carbs), 0);

    // Rough mock for Active Insulin (from last 4 hours)
    const activeInsulin = recentMeals
      .filter(m => new Date().getTime() - new Date(m.timestamp).getTime() < 4 * 60 * 60 * 1000)
      .reduce((sum, m) => sum + Number(m.insulinDose), 0);

    const settings = await storage.getUserSettings(userId);
    const target = settings ? Number(settings.targetGlucose) : 5.5;
    
    // Just a dummy logic for MVP
    let predicted = currentGlucose + (activeCarbs * 0.1) - (activeInsulin * Number(settings?.insulinSensitivityFactor ?? 2));
    if (predicted < 3.0) predicted = 3.0;
    
    let warning = undefined;
    if (predicted < 3.9) warning = "Hypoglycemia risk in the next 4 hours!";
    if (predicted > 10.0) warning = "Hyperglycemia risk. Consider a correction dose.";

    res.json({
      currentGlucose,
      predictedGlucoseIn4Hours: Number(predicted.toFixed(1)),
      activeInsulin: Number(activeInsulin.toFixed(1)),
      activeCarbs: Number(activeCarbs.toFixed(1)),
      warning
    });
  });

  app.get(api.weather.get.path, isAuthenticated, async (req: any, res) => {
    try {
      const lat = req.query.lat as string;
      const lon = req.query.lon as string;
      
      let temp = 22; // default safe temp
      let condition = "Clear";
      let location = "Unknown";
      
      if (lat && lon) {
        // open-meteo doesn't require API key
        try {
          const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`);
          if (response.ok) {
            const data = await response.json();
            temp = data.current.temperature_2m;
            location = "Your location";
            condition = "Current Weather";
          }
        } catch (e) {
          console.error("Weather fetch failed", e);
        }
      }

      const isSafe = temp >= 2 && temp <= 30;
      let message = "Temperature is safe for insulin.";
      if (temp > 30) {
        message = "Critical temperature! Heat can degrade insulin. Keep it in a thermal bag.";
      } else if (temp < 2) {
        message = "Critical temperature! Freezing destroys insulin. Keep it warm.";
      }

      res.json({
        temperature: temp,
        condition,
        location,
        isSafe,
        message
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to get weather" });
    }
  });

  return httpServer;
}

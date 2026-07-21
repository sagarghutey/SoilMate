import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSoilTestSchema, insertAchievementSchema, insertQuestionnaireSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Weather API route
  app.get("/api/weather/:lat/:lon", async (req, res) => {
    try {
      const { lat, lon } = req.params;
      const apiKey = process.env.OPENWEATHER_API_KEY || process.env.WEATHER_API_KEY;
      
      // If no API key is available, return demo weather data
      if (!apiKey || apiKey === "demo_key") {
        const demoWeatherData = {
          temperature: Math.round(22 + Math.random() * 10), // Random temp between 22-32°C
          humidity: Math.round(40 + Math.random() * 40), // Random humidity between 40-80%
          condition: ["clear sky", "few clouds", "partly cloudy", "light rain"][Math.floor(Math.random() * 4)],
          icon: "01d"
        };
        res.json(demoWeatherData);
        return;
      }
      
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );
      
      if (!response.ok) {
        // Fallback to demo data if API fails
        const demoWeatherData = {
          temperature: Math.round(22 + Math.random() * 10),
          humidity: Math.round(40 + Math.random() * 40),
          condition: "partly cloudy",
          icon: "02d"
        };
        res.json(demoWeatherData);
        return;
      }
      
      const data = await response.json();
      
      const weatherData = {
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        condition: data.weather[0].description,
        icon: data.weather[0].icon
      };
      
      res.json(weatherData);
    } catch (error) {
      console.error('Weather API error:', error);
      // Fallback to demo data
      const demoWeatherData = {
        temperature: 25,
        humidity: 60,
        condition: "pleasant weather",
        icon: "01d"
      };
      res.json(demoWeatherData);
    }
  });

  // Soil tests endpoints
  app.get("/api/soil-tests/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const soilTests = await storage.getSoilTests(userId);
      res.json(soilTests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch soil tests" });
    }
  });

  app.post("/api/soil-tests", async (req, res) => {
    try {
      const validatedData = insertSoilTestSchema.parse(req.body);
      const soilTest = await storage.createSoilTest(validatedData);
      res.json(soilTest);
    } catch (error) {
      res.status(400).json({ error: "Invalid soil test data" });
    }
  });

  // Achievements endpoints
  app.get("/api/achievements/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const achievements = await storage.getUserAchievements(userId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  app.post("/api/achievements", async (req, res) => {
    try {
      const validatedData = insertAchievementSchema.parse(req.body);
      const achievement = await storage.createAchievement(validatedData);
      res.json(achievement);
    } catch (error) {
      res.status(400).json({ error: "Invalid achievement data" });
    }
  });

  // Questionnaires endpoints
  app.get("/api/questionnaires/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const questionnaires = await storage.getUserQuestionnaires(userId);
      res.json(questionnaires);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch questionnaires" });
    }
  });

  app.post("/api/questionnaires", async (req, res) => {
    try {
      const validatedData = insertQuestionnaireSchema.parse(req.body);
      const questionnaire = await storage.createQuestionnaire(validatedData);
      res.json(questionnaire);
    } catch (error) {
      res.status(400).json({ error: "Invalid questionnaire data" });
    }
  });

  // User endpoints
  app.patch("/api/users/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const user = await storage.updateUser(id, req.body);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

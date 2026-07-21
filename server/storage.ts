import { type User, type InsertUser, type SoilTest, type InsertSoilTest, type Achievement, type InsertAchievement, type Questionnaire, type InsertQuestionnaire } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;

  // Soil test operations
  getSoilTests(userId: string): Promise<SoilTest[]>;
  getSoilTest(id: string): Promise<SoilTest | undefined>;
  createSoilTest(soilTest: InsertSoilTest): Promise<SoilTest>;

  // Achievement operations
  getUserAchievements(userId: string): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;

  // Questionnaire operations
  getUserQuestionnaires(userId: string): Promise<Questionnaire[]>;
  createQuestionnaire(questionnaire: InsertQuestionnaire): Promise<Questionnaire>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private soilTests: Map<string, SoilTest>;
  private achievements: Map<string, Achievement>;
  private questionnaires: Map<string, Questionnaire>;

  constructor() {
    this.users = new Map();
    this.soilTests = new Map();
    this.achievements = new Map();
    this.questionnaires = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      totalPoints: 0,
      currentStreak: 0,
      level: 1,
      language: "en",
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getSoilTests(userId: string): Promise<SoilTest[]> {
    return Array.from(this.soilTests.values()).filter(
      (test) => test.userId === userId
    );
  }

  async getSoilTest(id: string): Promise<SoilTest | undefined> {
    return this.soilTests.get(id);
  }

  async createSoilTest(insertSoilTest: InsertSoilTest): Promise<SoilTest> {
    const id = randomUUID();
    const soilTest: SoilTest = {
      id,
      userId: insertSoilTest.userId,
      imageData: insertSoilTest.imageData || null,
      location: insertSoilTest.location ? {
        latitude: insertSoilTest.location.latitude,
        longitude: insertSoilTest.location.longitude,
        address: typeof insertSoilTest.location.address === 'string' ? insertSoilTest.location.address : undefined
      } : null,
      analysis: insertSoilTest.analysis ? {
        colorScore: insertSoilTest.analysis.colorScore,
        textureScore: insertSoilTest.analysis.textureScore,
        organicScore: insertSoilTest.analysis.organicScore,
        overallScore: insertSoilTest.analysis.overallScore,
        recommendations: Array.isArray(insertSoilTest.analysis.recommendations) ? 
          insertSoilTest.analysis.recommendations.filter((r): r is string => typeof r === 'string') : []
      } : null,
      weatherData: insertSoilTest.weatherData ? {
        temperature: insertSoilTest.weatherData.temperature,
        humidity: insertSoilTest.weatherData.humidity,
        condition: insertSoilTest.weatherData.condition
      } : null,
      notes: insertSoilTest.notes || null,
      createdAt: new Date()
    };
    this.soilTests.set(id, soilTest);
    return soilTest;
  }

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values()).filter(
      (achievement) => achievement.userId === userId
    );
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = {
      ...insertAchievement,
      id,
      earnedAt: new Date()
    };
    this.achievements.set(id, achievement);
    return achievement;
  }

  async getUserQuestionnaires(userId: string): Promise<Questionnaire[]> {
    return Array.from(this.questionnaires.values()).filter(
      (questionnaire) => questionnaire.userId === userId
    );
  }

  async createQuestionnaire(insertQuestionnaire: InsertQuestionnaire): Promise<Questionnaire> {
    const id = randomUUID();
    const questionnaire: Questionnaire = {
      id,
      userId: insertQuestionnaire.userId,
      plantType: insertQuestionnaire.plantType || null,
      wateringFrequency: insertQuestionnaire.wateringFrequency || null,
      soilDescription: insertQuestionnaire.soilDescription || null,
      experience: insertQuestionnaire.experience || null,
      recommendations: insertQuestionnaire.recommendations || null,
      createdAt: new Date()
    };
    this.questionnaires.set(id, questionnaire);
    return questionnaire;
  }
}

export const storage = new MemStorage();

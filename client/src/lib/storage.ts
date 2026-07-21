import { UserProgress, SoilAnalysis, LocationData, Achievement } from "@/types/soil";

interface StoredData {
  userProgress: UserProgress;
  soilTests: Array<{
    id: string;
    analysis: SoilAnalysis;
    location?: LocationData;
    notes?: string;
    timestamp: string;
  }>;
  achievements: Achievement[];
  settings: {
    language: string;
    demoMode: boolean;
    notifications: boolean;
  };
}

class LocalStorageService {
  private readonly STORAGE_KEY = 'soilmate-data';
  private readonly CURRENT_USER_ID = 'demo-user'; // For demo purposes

  private getDefaultData(): StoredData {
    return {
      userProgress: {
        totalPoints: 0,
        currentStreak: 0,
        level: 1,
        soilTestsCount: 0,
        badgesEarned: 0
      },
      soilTests: [],
      achievements: [],
      settings: {
        language: 'en',
        demoMode: false,
        notifications: true
      }
    };
  }

  getData(): StoredData {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...this.getDefaultData(), ...parsed };
      }
    } catch (error) {
      console.error('Failed to load stored data:', error);
    }
    return this.getDefaultData();
  }

  saveData(data: Partial<StoredData>): void {
    try {
      const currentData = this.getData();
      const updatedData = { ...currentData, ...data };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedData));
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }

  addSoilTest(analysis: SoilAnalysis, location?: LocationData, notes?: string): void {
    const data = this.getData();
    const newTest = {
      id: `test-${Date.now()}`,
      analysis,
      location,
      notes,
      timestamp: new Date().toISOString()
    };
    
    data.soilTests.push(newTest);
    data.userProgress.soilTestsCount++;
    data.userProgress.totalPoints += 25; // Base points for soil test
    
    // Check for streaks
    this.updateStreak(data);
    
    this.saveData(data);
  }

  addAchievement(badgeType: string, name: string, description: string): void {
    const data = this.getData();
    const achievement: Achievement = {
      id: `achievement-${Date.now()}`,
      name,
      description,
      icon: this.getBadgeIcon(badgeType),
      earned: true,
      earnedAt: new Date()
    };
    
    data.achievements.push(achievement);
    data.userProgress.badgesEarned++;
    data.userProgress.totalPoints += 100; // Bonus points for achievements
    
    this.saveData(data);
  }

  updateProgress(updates: Partial<UserProgress>): void {
    const data = this.getData();
    data.userProgress = { ...data.userProgress, ...updates };
    
    // Level up logic
    const pointsPerLevel = 500;
    const newLevel = Math.floor(data.userProgress.totalPoints / pointsPerLevel) + 1;
    if (newLevel > data.userProgress.level) {
      data.userProgress.level = newLevel;
      // Could trigger level up achievement here
    }
    
    this.saveData(data);
  }

  private updateStreak(data: StoredData): void {
    const today = new Date().toDateString();
    const lastTest = data.soilTests[data.soilTests.length - 2]; // Previous test
    
    if (lastTest) {
      const lastTestDate = new Date(lastTest.timestamp).toDateString();
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
      
      if (lastTestDate === yesterday) {
        data.userProgress.currentStreak++;
      } else if (lastTestDate !== today) {
        data.userProgress.currentStreak = 1;
      }
    } else {
      data.userProgress.currentStreak = 1;
    }
    
    // Check for streak achievements
    if (data.userProgress.currentStreak === 7) {
      this.addAchievement('streak-master', 'Streak Master', 'Completed 7 days in a row');
    }
  }

  private getBadgeIcon(badgeType: string): string {
    const icons: Record<string, string> = {
      'soil-explorer': '🌱',
      'green-thumb': '🌿',
      'photo-pro': '📸',
      'streak-master': '🔥',
      'expert': '🏆',
      'harvest-hero': '🌾'
    };
    return icons[badgeType] || '🏅';
  }

  getSoilTestHistory(): Array<{
    id: string;
    analysis: SoilAnalysis;
    location?: LocationData;
    notes?: string;
    timestamp: string;
  }> {
    return this.getData().soilTests;
  }

  getAchievements(): Achievement[] {
    return this.getData().achievements;
  }

  getUserProgress(): UserProgress {
    return this.getData().userProgress;
  }

  getSettings() {
    return this.getData().settings;
  }

  updateSettings(updates: Partial<StoredData['settings']>): void {
    const data = this.getData();
    data.settings = { ...data.settings, ...updates };
    this.saveData(data);
  }

  clearAllData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  clearCurrentAnalysis(): void {
    // This will reset the current analysis state in components
    // Components should handle this by checking for reset signals
    localStorage.setItem('soilmate-reset-analysis', Date.now().toString());
  }
}

export const storageService = new LocalStorageService();

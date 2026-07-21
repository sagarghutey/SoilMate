import { useState, useEffect } from 'react';
import { UserProgress, Challenge, Badge } from '@/types/soil';
import { storageService } from '@/lib/storage';
import { getBadgeIcon, getBadgeColor } from '@/data/plant-database';

export function useGamification() {
  const [progress, setProgress] = useState<UserProgress>(() => 
    storageService.getUserProgress()
  );
  
  const [achievements, setAchievements] = useState<Badge[]>([]);
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);

  useEffect(() => {
    // Load initial data
    loadAchievements();
    loadCurrentChallenge();
    
    // Set up periodic updates
    const interval = setInterval(() => {
      setProgress(storageService.getUserProgress());
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  const loadAchievements = () => {
    const storedAchievements = storageService.getAchievements();
    const badgeTypes = [
      'soil-explorer',
      'green-thumb', 
      'photo-pro',
      'streak-master',
      'expert',
      'harvest-hero',
      'weather-watcher',
      'plant-parent',
      'compost-champion',
      'ph-master'
    ];
    
    const badges: Badge[] = badgeTypes.map(type => {
      const earned = storedAchievements.find(a => a.name.toLowerCase().includes(type.replace('-', ' ')));
      return {
        id: type,
        name: type.split('-').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' '),
        description: getBadgeDescription(type),
        icon: getBadgeIcon(type),
        earned: !!earned,
        earnedAt: earned?.earnedAt
      };
    });
    
    setAchievements(badges);
  };

  const loadCurrentChallenge = () => {
    // Generate daily challenge based on current date
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    
    const challenges = [
      {
        title: "Test 3 Different Soil Samples",
        description: "Compare and contrast various soil types",
        target: 3,
        reward: { points: 150, badge: "soil-explorer" }
      },
      {
        title: "Achieve High Soil Score",
        description: "Get a soil analysis score of 8.0 or higher",
        target: 1,
        reward: { points: 100, badge: "expert" }
      },
      {
        title: "Upload 5 Soil Photos",
        description: "Build your soil photo collection",
        target: 5,
        reward: { points: 75, badge: "photo-pro" }
      },
      {
        title: "Complete Weather Check",
        description: "Check weather conditions for gardening",
        target: 1,
        reward: { points: 50, badge: "weather-watcher" }
      }
    ];
    
    const challengeIndex = dayOfYear % challenges.length;
    const challengeTemplate = challenges[challengeIndex];
    
    const challenge: Challenge = {
      id: `daily-${today.toDateString()}`,
      title: challengeTemplate.title,
      description: challengeTemplate.description,
      progress: Math.min(progress.soilTestsCount, challengeTemplate.target),
      target: challengeTemplate.target,
      reward: challengeTemplate.reward,
      expiresAt: new Date(today.getTime() + 24 * 60 * 60 * 1000) // Expires in 24 hours
    };
    
    setCurrentChallenge(challenge);
  };

  const addPoints = (points: number) => {
    const currentProgress = storageService.getUserProgress();
    storageService.updateProgress({
      totalPoints: currentProgress.totalPoints + points
    });
    setProgress(storageService.getUserProgress());
  };

  const earnBadge = (badgeType: string) => {
    const badgeName = badgeType.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    
    storageService.addAchievement(
      badgeType,
      badgeName,
      getBadgeDescription(badgeType)
    );
    
    loadAchievements();
    addPoints(100); // Bonus points for earning badge
  };

  const checkAchievements = () => {
    const currentProgress = storageService.getUserProgress();
    
    // Check various achievement conditions
    if (currentProgress.soilTestsCount >= 1 && !achievements.find(a => a.id === 'soil-explorer')?.earned) {
      earnBadge('soil-explorer');
    }
    
    if (currentProgress.soilTestsCount >= 5 && !achievements.find(a => a.id === 'green-thumb')?.earned) {
      earnBadge('green-thumb');
    }
    
    if (currentProgress.currentStreak >= 7 && !achievements.find(a => a.id === 'streak-master')?.earned) {
      earnBadge('streak-master');
    }
    
    if (currentProgress.totalPoints >= 1000 && !achievements.find(a => a.id === 'expert')?.earned) {
      earnBadge('expert');
    }
  };

  const getLeaderboardData = () => {
    // Simulated leaderboard data
    return [
      { rank: 1, name: "GardenMaster", level: 15, points: 15420 },
      { rank: 2, name: "PlantWizard", level: 12, points: 8750 },
      { rank: 3, name: "SoilScientist", level: 10, points: 6200 },
      { rank: 4, name: "You", level: progress.level, points: progress.totalPoints, isCurrentUser: true },
      { rank: 5, name: "PlantLover", level: 7, points: 2180 },
    ];
  };

  return {
    progress,
    achievements,
    currentChallenge,
    addPoints,
    earnBadge,
    checkAchievements,
    getLeaderboardData,
    refreshData: () => {
      setProgress(storageService.getUserProgress());
      loadAchievements();
      loadCurrentChallenge();
    }
  };
}

function getBadgeDescription(badgeType: string): string {
  const descriptions: Record<string, string> = {
    'soil-explorer': 'Complete your first soil test',
    'green-thumb': 'Complete 5 soil tests',
    'photo-pro': 'Upload 10 soil photos',
    'streak-master': 'Maintain a 7-day streak',
    'expert': 'Reach 1000 total points',
    'harvest-hero': 'Complete 20 soil tests',
    'weather-watcher': 'Check weather 10 times',
    'plant-parent': 'Add 5 plant recommendations',
    'compost-champion': 'Learn about composting',
    'ph-master': 'Test soil pH levels'
  };
  return descriptions[badgeType] || 'Special achievement unlocked';
}

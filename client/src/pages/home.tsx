import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useLanguage } from '@/lib/language';
import { useGamification } from '@/hooks/use-gamification';
import { storageService } from '@/lib/storage';
import { Mascot } from '@/components/mascot';
import { LanguageToggle } from '@/components/language-toggle';
import { CameraModule } from '@/components/camera-module';
import { LocationWeather } from '@/components/location-weather';
import { Questionnaire } from '@/components/questionnaire';
import { Achievements } from '@/components/achievements';
import { PlantRecommendations } from '@/components/plant-recommendations';
import { ProgressTimeline } from '@/components/progress-timeline';
import { EducationalContent } from '@/components/educational-content';
import { 
  Sprout, 
  Star, 
  TestTubeDiagonal, 
  Flame, 
  Medal, 
  Plus, 
  History, 
  Share2,
  BarChart3,
  Clock
} from 'lucide-react';

export default function Home() {
  const { t, language, changeLanguage } = useLanguage();
  const { progress, refreshData } = useGamification();
  const [demoMode, setDemoMode] = useState(false);
  const [userProgress, setUserProgress] = useState(() => storageService.getUserProgress());
  const [showEducationalContent, setShowEducationalContent] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setUserProgress(storageService.getUserProgress());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleDemoModeToggle = (enabled: boolean) => {
    setDemoMode(enabled);
    storageService.updateSettings({ demoMode: enabled });
  };

  const handleNewSoilTest = () => {
    // Reset all soil analysis state and start fresh
    storageService.clearCurrentAnalysis();
    document.getElementById('camera-module')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewHistory = () => {
    document.getElementById('progress-timeline')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleShareResults = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My SoilMate Progress',
        text: `I've completed ${userProgress.soilTestsCount} soil tests and earned ${userProgress.totalPoints} points on SoilMate!`,
        url: window.location.href
      });
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(`Check out my SoilMate progress: ${userProgress.soilTestsCount} soil tests, ${userProgress.totalPoints} points!`);
    }
  };

  const handleShowEducationalContent = (contentId: string) => {
    setShowEducationalContent(contentId);
  };

  const handleBackToMain = () => {
    setShowEducationalContent(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm" data-testid="header">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Sprout className="text-primary-foreground text-xl" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">{t('appName')}</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <LanguageToggle />
            
            {/* Demo Mode Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">{t('demoMode')}</span>
              <Switch 
                checked={demoMode} 
                onCheckedChange={handleDemoModeToggle}
                data-testid="switch-demo-mode"
              />
              {demoMode && (
                <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full animate-pulse">
                  Demo Active
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Welcome Section with Mascot */}
        <section className="text-center mb-12">
          <Mascot 
            mood="happy" 
            showTip={true}
            message={demoMode ? "Demo mode is active! Explore all features with sample data." : undefined}
          />
          <h2 className="text-4xl font-bold text-foreground mb-4">{t('welcome')}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('welcomeDescription')}
          </p>
        </section>

        {/* Stats Overview */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12" data-testid="stats-overview">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{t('totalPoints')}</p>
                  <p className="text-3xl font-bold text-primary" data-testid="text-total-points">
                    {userProgress.totalPoints.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Star className="text-primary text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{t('soilTests')}</p>
                  <p className="text-3xl font-bold text-accent" data-testid="text-soil-tests">
                    {userProgress.soilTestsCount}
                  </p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <TestTubeDiagonal className="text-accent text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{t('currentStreak')}</p>
                  <p className="text-3xl font-bold text-orange-500" data-testid="text-current-streak">
                    {userProgress.currentStreak}
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center">
                  <Flame className="text-orange-500 text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{t('badgesEarned')}</p>
                  <p className="text-3xl font-bold text-purple-500" data-testid="text-badges-earned">
                    {userProgress.badgesEarned}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center">
                  <Medal className="text-purple-500 text-xl" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Camera Module */}
        <section id="camera-module" className="mb-12">
          <CameraModule />
        </section>

        {/* Location & Weather */}
        <section className="mb-12">
          <LocationWeather />
        </section>

        {/* Questionnaire */}
        <section id="questionnaire-section" className="mb-12">
          <Questionnaire />
        </section>

        {/* Achievements */}
        <section className="mb-12">
          <Achievements />
        </section>

        {/* Data Visualization */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="rounded-2xl shadow-lg border border-border">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center space-x-2">
                <BarChart3 className="text-primary" />
                <span>Soil Health Trends</span>
              </h3>
              <div className="h-64 bg-muted/50 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-primary mb-4 mx-auto" />
                  <p className="text-muted-foreground">
                    Chart visualization will show your soil health improvements over time
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Complete more soil tests to see trends
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last 30 days</span>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-foreground">Health Score</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg border border-border">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center space-x-2">
                <Clock className="text-accent" />
                <span>{t('recentActivity')}</span>
              </h3>
              <div className="space-y-4">
                {storageService.getSoilTestHistory().slice(0, 3).map((test, index) => (
                  <div key={test.id} className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <TestTubeDiagonal className="text-primary w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        Soil test completed - Score: {test.analysis.overallScore}/10
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(test.timestamp).toLocaleDateString()} • +25 points
                      </p>
                    </div>
                    <div className="text-primary font-bold">+25</div>
                  </div>
                ))}
                {storageService.getSoilTestHistory().length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No recent activity yet</p>
                    <p className="text-sm">Complete your first soil test to see activity here</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Plant Recommendations */}
        <section className="mb-12">
          <PlantRecommendations />
        </section>

        {/* Educational Content & Quick Actions */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            {showEducationalContent ? (
              <EducationalContent 
                contentId={showEducationalContent} 
                onBack={handleBackToMain} 
              />
            ) : (
              <Card className="rounded-2xl shadow-lg border border-border">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center space-x-3">
                    <Sprout className="text-primary" />
                    <span>{t('learnAndGrow')}</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div 
                        onClick={() => handleShowEducationalContent('soil-basics')}
                        className="bg-primary/10 rounded-xl p-4 border border-primary/20 hover:bg-primary/15 transition-colors cursor-pointer"
                        data-testid="link-soil-basics"
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <Sprout className="text-primary-foreground w-4 h-4" />
                          </div>
                          <h4 className="font-semibold text-foreground">Soil Basics Tutorial</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Learn about soil composition, pH levels, and nutrient content
                        </p>
                        <div className="mt-3 flex items-center text-xs text-primary">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>5 min read</span>
                        </div>
                      </div>

                      <div 
                        onClick={() => handleShowEducationalContent('photo-guide')}
                        className="bg-accent/10 rounded-xl p-4 border border-accent/20 hover:bg-accent/15 transition-colors cursor-pointer"
                        data-testid="link-photo-guide"
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                            <TestTubeDiagonal className="text-accent-foreground w-4 h-4" />
                          </div>
                          <h4 className="font-semibold text-foreground">Photo Analysis Guide</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          How to take perfect soil photos for accurate analysis
                        </p>
                        <div className="mt-3 flex items-center text-xs text-accent">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>3 min read</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div 
                        onClick={() => handleShowEducationalContent('planting-calendar')}
                        className="bg-green-500/10 rounded-xl p-4 border border-green-500/20 hover:bg-green-500/15 transition-colors cursor-pointer"
                        data-testid="link-planting-calendar"
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <Sprout className="text-white w-4 h-4" />
                          </div>
                          <h4 className="font-semibold text-foreground">Planting Calendar</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Seasonal guide for optimal planting times
                        </p>
                        <div className="mt-3 flex items-center text-xs text-green-500">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>7 min read</span>
                        </div>
                      </div>

                      <div 
                        onClick={() => handleShowEducationalContent('soil-improvement')}
                        className="bg-orange-500/10 rounded-xl p-4 border border-orange-500/20 hover:bg-orange-500/15 transition-colors cursor-pointer"
                        data-testid="link-soil-improvement"
                      >
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                            <Star className="text-white w-4 h-4" />
                          </div>
                          <h4 className="font-semibold text-foreground">Soil Improvement</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Tips for enhancing soil quality naturally
                        </p>
                        <div className="mt-3 flex items-center text-xs text-orange-500">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>6 min read</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-lg border border-border">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
                  <Star className="text-yellow-500" />
                  <span>{t('quickActions')}</span>
                </h4>
                <div className="space-y-3">
                  <Button
                    onClick={handleNewSoilTest}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
                    data-testid="button-new-soil-test"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('newSoilTest')}</span>
                  </Button>
                  <Button
                    onClick={handleViewHistory}
                    className="w-full bg-accent text-accent-foreground py-3 rounded-xl font-medium hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2"
                    data-testid="button-view-history"
                  >
                    <History className="w-4 h-4" />
                    <span>{t('viewHistory')}</span>
                  </Button>
                  <Button
                    onClick={handleShareResults}
                    className="w-full bg-secondary text-secondary-foreground py-3 rounded-xl font-medium hover:bg-secondary/90 transition-colors flex items-center justify-center space-x-2"
                    data-testid="button-share-results"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{t('shareResults')}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Progress Timeline */}
        <section id="progress-timeline" className="mb-12">
          <ProgressTimeline />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Sprout className="text-primary-foreground text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">{t('appName')}</h3>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                Empowering gardeners with smart soil analysis and personalized recommendations for healthier plants and better harvests.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Soil Analysis</li>
                <li>Plant Recommendations</li>
                <li>Weather Integration</li>
                <li>Progress Tracking</li>
                <li>Educational Content</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Community Forum</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="text-muted-foreground text-sm">
              &copy; 2024 SoilMate. Made with 💚 for better gardens everywhere.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-20 right-10 text-4xl float opacity-20">🌿</div>
        <div className="absolute top-40 left-10 text-3xl float opacity-15" style={{animationDelay: '-2s'}}>🍃</div>
        <div className="absolute bottom-32 right-20 text-3xl float opacity-10" style={{animationDelay: '-4s'}}>🌸</div>
        <div className="absolute bottom-48 left-16 text-2xl float opacity-15" style={{animationDelay: '-1s'}}>🌼</div>
      </div>
    </div>
  );
}

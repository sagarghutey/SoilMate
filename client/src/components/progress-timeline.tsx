import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/lib/language';
import { storageService } from '@/lib/storage';
import { History, Star, Medal, TestTubeDiagonal, Sprout, Camera } from 'lucide-react';

export function ProgressTimeline() {
  const { t } = useLanguage();
  const soilTestHistory = storageService.getSoilTestHistory();
  const achievements = storageService.getAchievements();

  // Combine and sort timeline events
  const timelineEvents = [
    ...soilTestHistory.map(test => ({
      id: test.id,
      type: 'soil-test' as const,
      title: `Soil Test Completed - Score: ${test.analysis.overallScore}/10`,
      description: `Analyzed soil sample. Overall health score: ${test.analysis.overallScore}/10`,
      timestamp: new Date(test.timestamp),
      points: 25,
      icon: TestTubeDiagonal,
      iconColor: 'text-primary',
      bgColor: 'bg-primary',
      data: test
    })),
    ...achievements.map(achievement => ({
      id: achievement.id,
      type: 'achievement' as const,
      title: `Earned "${achievement.name}" Badge`,
      description: achievement.description,
      timestamp: new Date(achievement.earnedAt || Date.now()),
      points: 100,
      icon: Medal,
      iconColor: 'text-purple-500',
      bgColor: 'bg-purple-500',
      data: achievement
    }))
  ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const getTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    
    return formatDate(date);
  };

  return (
    <Card className="rounded-2xl shadow-lg border border-border" data-testid="progress-timeline">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-foreground flex items-center space-x-3">
          <History className="text-primary" />
          <span>{t('soilJourney')}</span>
        </CardTitle>
      </CardHeader>

      <CardContent>
        {timelineEvents.length > 0 ? (
          <div className="relative">
            {/* History Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>
            
            <div className="space-y-8">
              {timelineEvents.map((event, index) => {
                const IconComponent = event.icon;
                return (
                  <div key={event.id} className="relative flex items-start space-x-6" data-testid={`timeline-event-${event.id}`}>
                    {/* Icon */}
                    <div className={`relative z-10 w-16 h-16 ${event.bgColor} rounded-full flex items-center justify-center shadow-lg`}>
                      <IconComponent className="text-white text-xl" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 bg-muted/50 rounded-xl p-4 hover:bg-muted/70 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-foreground">{event.title}</h4>
                        <span className="text-xs text-muted-foreground">{formatDate(event.timestamp)}</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                      
                      {/* Event-specific details */}
                      {event.type === 'soil-test' && event.data && (
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">Color</p>
                            <p className="text-sm font-medium text-foreground">
                              {(event.data as any).analysis.colorScore}/10
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">Texture</p>
                            <p className="text-sm font-medium text-foreground">
                              {(event.data as any).analysis.textureScore}/10
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">Organic</p>
                            <p className="text-sm font-medium text-foreground">
                              {(event.data as any).analysis.organicScore}/10
                            </p>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1 text-xs">
                            <Star className="w-3 h-3 text-yellow-400" />
                            <span className="text-muted-foreground">+{event.points} points</span>
                          </div>
                          {event.type === 'achievement' && (
                            <Badge variant="outline" className="text-xs">
                              <Medal className="w-3 h-3 mr-1" />
                              Achievement
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">{getTimeAgo(event.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="relative">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Sprout className="w-12 h-12 text-muted-foreground" />
              </div>
              <div className="absolute top-4 right-1/2 transform translate-x-6">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                  <Camera className="w-3 h-3 text-primary" />
                </div>
              </div>
            </div>
            
            <h4 className="text-xl font-semibold text-foreground mb-2">Start Your Soil Journey</h4>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Your soil health journey begins with your first test. Capture a soil sample to see your progress timeline grow.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="text-center p-4 bg-primary/5 rounded-lg border border-primary/10">
                <Camera className="w-8 h-8 text-primary mx-auto mb-2" />
                <h5 className="font-medium text-foreground mb-1">1. Capture</h5>
                <p className="text-sm text-muted-foreground">Take a photo of your soil sample</p>
              </div>
              
              <div className="text-center p-4 bg-accent/5 rounded-lg border border-accent/10">
                <TestTubeDiagonal className="w-8 h-8 text-accent mx-auto mb-2" />
                <h5 className="font-medium text-foreground mb-1">2. Analyze</h5>
                <p className="text-sm text-muted-foreground">Get detailed soil health insights</p>
              </div>
              
              <div className="text-center p-4 bg-green-500/5 rounded-lg border border-green-500/10">
                <Sprout className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <h5 className="font-medium text-foreground mb-1">3. Improve</h5>
                <p className="text-sm text-muted-foreground">Follow recommendations to enhance soil</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useGamification } from '@/hooks/use-gamification';
import { useLanguage } from '@/lib/language';
import { getBadgeIcon, getBadgeColor } from '@/data/plant-database';
import { Trophy, Medal, Target, BarChart3, Crown } from 'lucide-react';

export function Achievements() {
  const { t } = useLanguage();
  const { progress, achievements, currentChallenge, getLeaderboardData } = useGamification();
  const leaderboardData = getLeaderboardData();

  return (
    <div className="space-y-8" data-testid="achievements-section">
      <h3 className="text-2xl font-bold text-foreground flex items-center space-x-3">
        <Trophy className="text-yellow-500" />
        <span>{t('achievements')}</span>
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Achievement Badges */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Medal className="text-purple-500" />
            <span>{t('earnedBadges')}</span>
          </h4>
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((badge) => (
              <div
                key={badge.id}
                className={`bg-card rounded-xl p-4 text-center border border-border hover:shadow-lg transition-shadow ${
                  badge.earned ? 'badge-glow' : 'opacity-50'
                }`}
                data-testid={`badge-${badge.id}`}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <p className="text-xs font-medium text-foreground truncate" title={badge.name}>
                  {badge.name}
                </p>
                {badge.earned && badge.earnedAt && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(badge.earnedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              {achievements.filter(a => a.earned).length} of {achievements.length} badges earned
            </p>
          </div>
        </div>

        {/* Current Challenge */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Target className="text-orange-500" />
            <span>{t('dailyChallenge')}</span>
          </h4>
          {currentChallenge ? (
            <Card className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="text-2xl">🎯</div>
                  <div>
                    <h5 className="font-semibold text-foreground">{currentChallenge.title}</h5>
                    <p className="text-sm text-muted-foreground">{currentChallenge.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-orange-500">
                      {currentChallenge.progress}/{currentChallenge.target}
                    </span>
                  </div>
                  <Progress 
                    value={(currentChallenge.progress / currentChallenge.target) * 100} 
                    className="h-2"
                    data-testid="challenge-progress"
                  />
                </div>
                <div className="mt-4 flex items-center space-x-2 text-sm text-accent">
                  <Trophy className="w-4 h-4" />
                  <span className="font-medium">
                    Reward: {currentChallenge.reward.points} points
                    {currentChallenge.reward.badge && ` + ${currentChallenge.reward.badge} badge`}
                  </span>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-muted/50">
              <CardContent className="p-6 text-center">
                <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No active challenges</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Leaderboard */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <BarChart3 className="text-primary" />
            <span>{t('leaderboard')}</span>
          </h4>
          <div className="space-y-3">
            {leaderboardData.map((user) => (
              <div
                key={user.rank}
                className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                  user.isCurrentUser 
                    ? 'bg-accent/10 border border-accent/20' 
                    : 'bg-muted/50 hover:bg-muted'
                }`}
                data-testid={`leaderboard-${user.rank}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    user.rank === 1 ? 'bg-yellow-500 text-white' :
                    user.rank === 2 ? 'bg-gray-400 text-white' :
                    user.rank === 3 ? 'bg-orange-600 text-white' :
                    user.isCurrentUser ? 'bg-accent text-accent-foreground' :
                    'bg-primary text-primary-foreground'
                  }`}>
                    {user.rank === 1 ? <Crown className="w-4 h-4" /> : user.rank}
                  </div>
                  <div>
                    <p className="font-medium text-foreground flex items-center space-x-1">
                      <span>{user.name}</span>
                      {user.isCurrentUser && <Crown className="w-3 h-3 text-accent" />}
                    </p>
                    <p className="text-xs text-muted-foreground">Level {user.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    user.isCurrentUser ? 'text-accent' : 'text-primary'
                  }`}>
                    {user.points.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">points</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

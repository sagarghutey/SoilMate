import { SoilAnalysis } from '@/types/soil';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/language';
import { BarChart3, Save } from 'lucide-react';

interface SoilAnalysisResultsProps {
  analysis: SoilAnalysis;
  onSave?: () => void;
}

export function SoilAnalysisResults({ analysis, onSave }: SoilAnalysisResultsProps) {
  const { t } = useLanguage();

  const getScoreColor = (score: number): string => {
    if (score >= 8) return 'text-green-600 bg-green-600';
    if (score >= 6) return 'text-yellow-600 bg-yellow-600';
    return 'text-red-600 bg-red-600';
  };

  const getProgressWidth = (score: number): string => {
    return `${(score / 10) * 100}%`;
  };

  return (
    <div className="bg-accent/10 rounded-xl p-6 border border-accent/20" data-testid="soil-analysis-results">
      <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <BarChart3 className="text-accent" />
        <span>{t('soilAnalysisResults')}</span>
      </h4>
      
      {/* Individual Scores */}
      <div className="space-y-4 mb-6">
        <div data-testid="color-score">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">{t('soilColorIndex')}</span>
            <span className={`text-sm font-bold ${getScoreColor(analysis.colorScore).split(' ')[0]}`}>
              {analysis.colorScore}/10
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${getScoreColor(analysis.colorScore).split(' ')[1]}`}
              style={{ width: getProgressWidth(analysis.colorScore) }}
            />
          </div>
        </div>

        <div data-testid="texture-score">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">{t('textureQuality')}</span>
            <span className={`text-sm font-bold ${getScoreColor(analysis.textureScore).split(' ')[0]}`}>
              {analysis.textureScore}/10
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${getScoreColor(analysis.textureScore).split(' ')[1]}`}
              style={{ width: getProgressWidth(analysis.textureScore) }}
            />
          </div>
        </div>

        <div data-testid="organic-score">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">{t('organicContent')}</span>
            <span className={`text-sm font-bold ${getScoreColor(analysis.organicScore).split(' ')[0]}`}>
              {analysis.organicScore}/10
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${getScoreColor(analysis.organicScore).split(' ')[1]}`}
              style={{ width: getProgressWidth(analysis.organicScore) }}
            />
          </div>
        </div>
      </div>

      {/* Overall Score Circle */}
      <div className="flex justify-center mb-6" data-testid="overall-score">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle 
              cx="50" 
              cy="50" 
              r="45" 
              stroke="hsl(var(--muted))" 
              strokeWidth="10" 
              fill="none"
            />
            <circle 
              cx="50" 
              cy="50" 
              r="45" 
              stroke="hsl(var(--accent))" 
              strokeWidth="10" 
              fill="none" 
              className="progress-circle" 
              style={{ '--progress': analysis.overallScore * 10 } as React.CSSProperties}
              strokeDasharray="283"
              strokeDashoffset={283 - (283 * analysis.overallScore) / 10}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-accent">
              {analysis.overallScore}
            </span>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      {analysis.recommendations.length > 0 && (
        <div className="mb-6" data-testid="recommendations">
          <h5 className="font-medium text-foreground mb-3">Recommendations:</h5>
          <ul className="space-y-2">
            {analysis.recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                <span className="text-accent mt-1">•</span>
                <span>{recommendation}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Save Button */}
      {onSave && (
        <Button
          onClick={onSave}
          className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
          data-testid="button-save-analysis"
        >
          <Save className="w-4 h-4" />
          <span>Save Analysis</span>
        </Button>
      )}
    </div>
  );
}

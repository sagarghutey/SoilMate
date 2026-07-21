import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useLanguage } from '@/lib/language';
import { ClipboardCheck, Bot, CheckCircle } from 'lucide-react';

interface QuestionnaireData {
  plantType: string;
  wateringFrequency: string;
  soilDescription: string;
  experience: string;
}

export function Questionnaire() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<QuestionnaireData>({
    plantType: '',
    wateringFrequency: '',
    soilDescription: '',
    experience: ''
  });
  const [showRecommendations, setShowRecommendations] = useState(false);

  const experienceLevels = [
    { value: 'beginner', label: t('beginner') },
    { value: 'intermediate', label: t('intermediate') },
    { value: 'advanced', label: t('advanced') },
    { value: 'expert', label: t('expert') }
  ];

  const plantTypes = [
    { value: 'vegetables', label: t('vegetables') },
    { value: 'flowers', label: t('flowers') },
    { value: 'herbs', label: t('herbs') },
    { value: 'trees', label: t('trees') }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowRecommendations(true);
  };

  const generateRecommendations = (): string[] => {
    const recommendations: string[] = [];
    
    if (formData.plantType === 'vegetables') {
      recommendations.push("Add compost to improve organic matter content for vegetable growth");
      recommendations.push("Ensure good drainage as most vegetables don't like waterlogged soil");
    } else if (formData.plantType === 'herbs') {
      recommendations.push("Herbs prefer well-draining soil - consider adding perlite or sand");
      recommendations.push("Most herbs thrive in slightly alkaline soil (pH 6.5-7.5)");
    }
    
    if (formData.wateringFrequency === 'daily') {
      recommendations.push("Consider improving soil drainage to prevent overwatering");
      recommendations.push("Mulch around plants to help retain moisture and reduce watering needs");
    }
    
    if (formData.experience === 'beginner') {
      recommendations.push("Start with easy-to-grow plants that are forgiving of soil conditions");
      recommendations.push("Consider using a soil pH test kit to understand your soil better");
    }
    
    if (!recommendations.length) {
      recommendations.push("Continue regular soil testing to maintain healthy growing conditions");
      recommendations.push("Consider seasonal soil amendments based on your plant choices");
    }
    
    return recommendations;
  };

  return (
    <Card className="rounded-2xl shadow-lg border border-border" data-testid="questionnaire">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-foreground flex items-center space-x-3">
          <ClipboardCheck className="text-primary" />
          <span>{t('soilAssessment')}</span>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <Label htmlFor="plant-type" className="block text-sm font-medium text-foreground mb-2">
                {t('plantType')}
              </Label>
              <Select 
                value={formData.plantType} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, plantType: value }))}
              >
                <SelectTrigger className="w-full" data-testid="select-plant-type">
                  <SelectValue placeholder="Select plant type" />
                </SelectTrigger>
                <SelectContent>
                  {plantTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="block text-sm font-medium text-foreground mb-2">
                {t('wateringFrequency')}
              </Label>
              <RadioGroup 
                value={formData.wateringFrequency}
                onValueChange={(value) => setFormData(prev => ({ ...prev, wateringFrequency: value }))}
                className="space-y-2"
              >
                <div className="flex items-center space-x-2 hover:bg-muted/50 p-2 rounded-lg transition-colors">
                  <RadioGroupItem value="daily" id="daily" data-testid="radio-daily" />
                  <Label htmlFor="daily" className="cursor-pointer">{t('daily')}</Label>
                </div>
                <div className="flex items-center space-x-2 hover:bg-muted/50 p-2 rounded-lg transition-colors">
                  <RadioGroupItem value="every-few-days" id="every-few-days" data-testid="radio-every-few-days" />
                  <Label htmlFor="every-few-days" className="cursor-pointer">{t('everyFewDays')}</Label>
                </div>
                <div className="flex items-center space-x-2 hover:bg-muted/50 p-2 rounded-lg transition-colors">
                  <RadioGroupItem value="weekly" id="weekly" data-testid="radio-weekly" />
                  <Label htmlFor="weekly" className="cursor-pointer">{t('weekly')}</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="soil-description" className="block text-sm font-medium text-foreground mb-2">
                {t('soilTexture')}
              </Label>
              <Textarea
                id="soil-description"
                value={formData.soilDescription}
                onChange={(e) => setFormData(prev => ({ ...prev, soilDescription: e.target.value }))}
                className="w-full resize-none"
                rows={3}
                placeholder="e.g., Sandy, clay-like, loamy..."
                data-testid="textarea-soil-description"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div>
              <Label className="block text-sm font-medium text-foreground mb-2">
                {t('experience')}
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {experienceLevels.map(level => (
                  <Button
                    key={level.value}
                    type="button"
                    variant={formData.experience === level.value ? "default" : "outline"}
                    className="h-12"
                    onClick={() => setFormData(prev => ({ ...prev, experience: level.value }))}
                    data-testid={`button-experience-${level.value}`}
                  >
                    {level.label}
                  </Button>
                ))}
              </div>
            </div>

            {showRecommendations ? (
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20">
                <h4 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Bot className="text-primary" />
                  <span>AI Recommendations</span>
                </h4>
                <div className="space-y-3">
                  {generateRecommendations().map((recommendation, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-primary-foreground" />
                      </div>
                      <p className="text-sm text-foreground">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20">
                <h4 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Bot className="text-primary" />
                  <span>AI Recommendations</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  Complete the questionnaire to receive personalized soil improvement recommendations.
                </p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground py-4 rounded-xl font-semibold text-lg hover:from-primary/90 hover:to-accent/90 transition-all shadow-lg"
              data-testid="button-generate-recommendations"
            >
              {t('generateRecommendations')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

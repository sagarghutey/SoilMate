import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/lib/language';
import { plantDatabase } from '@/data/plant-database';
import { Sprout, Star, ExternalLink } from 'lucide-react';

export function PlantRecommendations() {
  const { t } = useLanguage();

  const getSuitabilityColor = (score: number): string => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getSuitabilityLabel = (score: number): string => {
    if (score >= 90) return t('perfectMatch');
    if (score >= 80) return t('goodMatch');
    return 'Fair Match';
  };

  const renderStars = (score: number) => {
    const stars = Math.round((score / 100) * 5);
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  const handleLearnMore = (plantId: string) => {
    // In a real app, this would navigate to a detailed plant guide
    console.log(`Learn more about plant: ${plantId}`);
  };

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-primary/10" data-testid="plant-recommendations">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-foreground flex items-center space-x-3">
          <Sprout className="text-primary" />
          <span>{t('recommendedPlants')}</span>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plantDatabase.map((plant) => (
            <Card
              key={plant.id}
              className="overflow-hidden hover:shadow-xl transition-shadow border border-border"
              data-testid={`plant-card-${plant.id}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300`;
                  }}
                />
              </div>
              
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{plant.name}</h4>
                  <Badge 
                    variant="secondary" 
                    className={`text-xs ${getSuitabilityColor(plant.suitabilityScore)}`}
                  >
                    {plant.suitabilityScore}%
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {plant.description}
                </p>

                {/* Requirements */}
                <div className="mb-3">
                  <h5 className="text-xs font-medium text-foreground mb-1">Requirements:</h5>
                  <div className="flex flex-wrap gap-1">
                    {plant.requirements.slice(0, 2).map((requirement, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {requirement}
                      </Badge>
                    ))}
                    {plant.requirements.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{plant.requirements.length - 2} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      {renderStars(plant.suitabilityScore)}
                    </div>
                    <span className={`text-xs font-medium ${getSuitabilityColor(plant.suitabilityScore)}`}>
                      {getSuitabilityLabel(plant.suitabilityScore)}
                    </span>
                  </div>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs h-7"
                    onClick={() => handleLearnMore(plant.id)}
                    data-testid={`button-learn-more-${plant.id}`}
                  >
                    <span>{t('learnMore')}</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {plantDatabase.length === 0 && (
          <div className="text-center py-12">
            <Sprout className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-foreground mb-2">No Plant Recommendations Yet</h4>
            <p className="text-muted-foreground">
              Complete a soil test to get personalized plant recommendations for your garden
            </p>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Plant recommendations are based on your soil analysis results and local growing conditions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, Lightbulb, Target, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/lib/language';

interface EducationalContentProps {
  contentId: string;
  onBack: () => void;
}

const educationalContent = {
  'soil-basics': {
    title: 'Soil Basics Tutorial',
    icon: '🌱',
    content: [
      {
        section: 'What is Soil?',
        content: 'Soil is a complex ecosystem made up of minerals, organic matter, water, and air. Understanding its composition helps you make better gardening decisions.'
      },
      {
        section: 'Soil Components',
        content: 'Healthy soil consists of 45% minerals, 25% water, 25% air, and 5% organic matter. The balance of these components determines soil quality.'
      },
      {
        section: 'pH Levels',
        content: 'Soil pH ranges from 0-14. Most plants prefer slightly acidic to neutral soil (6.0-7.0). Test your soil pH to choose the right plants.'
      },
      {
        section: 'Nutrients',
        content: 'Plants need three primary nutrients: Nitrogen (N) for growth, Phosphorus (P) for roots and flowers, and Potassium (K) for overall health.'
      },
      {
        section: 'Texture Types',
        content: 'Sandy soil drains quickly but needs frequent watering. Clay soil holds moisture but may waterlog. Loamy soil is the ideal balance.'
      }
    ],
    tips: [
      'Test your soil before planting anything new',
      'Add compost regularly to improve soil structure',
      'Avoid walking on wet soil to prevent compaction'
    ]
  },
  'photo-guide': {
    title: 'Photo Analysis Guide',
    icon: '📸',
    content: [
      {
        section: 'Lighting',
        content: 'Take photos in natural daylight for best color accuracy. Avoid direct sunlight which can create harsh shadows.'
      },
      {
        section: 'Sample Preparation',
        content: 'Remove any debris, rocks, or plant material. Use a trowel to gather a representative sample from 2-3 inches deep.'
      },
      {
        section: 'Camera Position',
        content: 'Hold your device 6-12 inches above the soil. Keep the camera parallel to the ground for consistent results.'
      },
      {
        section: 'Background',
        content: 'Place soil on a clean, neutral background like white paper or a plate. This helps our analysis focus on soil color.'
      },
      {
        section: 'Multiple Angles',
        content: 'Take 2-3 photos from different angles if possible. This gives a more complete picture of your soil\'s characteristics.'
      }
    ],
    tips: [
      'Clean your camera lens before taking photos',
      'Take photos when soil is slightly moist, not wet',
      'Include a coin or ruler for size reference'
    ]
  },
  'planting-calendar': {
    title: 'Seasonal Planting Guide',
    icon: '🌿',
    content: [
      {
        section: 'Spring (March-May)',
        content: 'Best time for cool-season crops like lettuce, peas, and spinach. Start preparing beds and adding compost.'
      },
      {
        section: 'Summer (June-August)',
        content: 'Plant warm-season crops like tomatoes, peppers, and beans. Focus on watering and mulching to retain moisture.'
      },
      {
        section: 'Fall (September-November)',
        content: 'Second planting of cool-season crops. Plant garlic and cover crops to improve soil over winter.'
      },
      {
        section: 'Winter (December-February)',
        content: 'Planning season! Order seeds, plan garden layout, and start seeds indoors for early spring transplants.'
      },
      {
        section: 'Year-Round Tips',
        content: 'Maintain compost pile, protect soil with mulch, and observe how your garden changes through seasons.'
      }
    ],
    tips: [
      'Check your local frost dates before planting',
      'Plant flowers that bloom in different seasons',
      'Rotate crop families to prevent soil depletion'
    ]
  },
  'soil-improvement': {
    title: 'Natural Soil Enhancement',
    icon: '⭐',
    content: [
      {
        section: 'Composting',
        content: 'Add kitchen scraps and yard waste to create nutrient-rich compost. Turn every 2-3 weeks for faster decomposition.'
      },
      {
        section: 'Cover Crops',
        content: 'Plant nitrogen-fixing crops like clover or beans in unused beds. They add nutrients and prevent soil erosion.'
      },
      {
        section: 'Mulching',
        content: 'Apply 2-3 inches of organic mulch around plants. This retains moisture, suppresses weeds, and adds organic matter.'
      },
      {
        section: 'Natural Amendments',
        content: 'Use bone meal for phosphorus, kelp meal for trace minerals, and coffee grounds for slight acidity.'
      },
      {
        section: 'Beneficial Organisms',
        content: 'Encourage earthworms and beneficial bacteria with organic matter. Avoid chemical pesticides that harm soil life.'
      }
    ],
    tips: [
      'Start small and expand your compost system gradually',
      'Test soil annually to track improvements',
      'Be patient - soil improvement takes time'
    ]
  }
};

export function EducationalContent({ contentId, onBack }: EducationalContentProps) {
  const { t } = useLanguage();
  const [completedSections, setCompletedSections] = useState<Set<number>>(new Set());
  
  const content = educationalContent[contentId as keyof typeof educationalContent];
  
  if (!content) {
    return (
      <Card className="rounded-2xl shadow-lg border border-border">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Content not found</p>
          <Button onClick={onBack} className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </CardContent>
      </Card>
    );
  }

  const toggleSectionComplete = (index: number) => {
    const newCompleted = new Set(completedSections);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedSections(newCompleted);
  };

  const progressPercentage = (completedSections.size / content.content.length) * 100;

  return (
    <Card className="rounded-2xl shadow-lg border border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="flex items-center space-x-2"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Learn & Grow</span>
          </Button>
        </div>
        
        <CardTitle className="text-2xl font-bold flex items-center space-x-3 mt-4">
          <span className="text-3xl">{content.icon}</span>
          <span>{content.title}</span>
        </CardTitle>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8">
        <div className="space-y-6">
          {content.content.map((section, index) => (
            <div 
              key={index}
              className={`border rounded-xl p-6 transition-all ${
                completedSections.has(index) 
                  ? 'bg-primary/10 border-primary/30' 
                  : 'bg-muted/50 border-border'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span>{section.section}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSectionComplete(index)}
                  className={`ml-4 ${completedSections.has(index) ? 'text-primary' : 'text-muted-foreground'}`}
                  data-testid={`button-complete-section-${index}`}
                >
                  <CheckCircle className={`w-5 h-5 ${completedSections.has(index) ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </div>
          ))}

          {/* Tips Section */}
          <div className="bg-accent/10 border border-accent/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-accent" />
              <span>Pro Tips</span>
            </h3>
            <ul className="space-y-2">
              {content.tips.map((tip, index) => (
                <li key={index} className="flex items-start space-x-2 text-muted-foreground">
                  <Target className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Completion Badge */}
          {progressPercentage === 100 && (
            <div className="bg-primary/10 border border-primary/30 rounded-xl p-6 text-center">
              <div className="text-4xl mb-2">🏆</div>
              <h3 className="text-lg font-semibold text-primary mb-2">Congratulations!</h3>
              <p className="text-muted-foreground">
                You've completed the {content.title}. Keep practicing these techniques for better soil health!
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
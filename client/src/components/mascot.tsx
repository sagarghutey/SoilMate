import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/language';

interface MascotProps {
  mood?: 'happy' | 'excited' | 'thinking' | 'celebrating';
  message?: string;
  showTip?: boolean;
}

export function Mascot({ mood = 'happy', message, showTip = true }: MascotProps) {
  const { t } = useLanguage();
  const [currentTip, setCurrentTip] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const tips = [
    "Take photos in natural light for better soil analysis!",
    "Dark, rich soil usually indicates high organic content.",
    "Morning is the best time for soil testing.",
    "Remember to water your plants regularly!",
    "Compost is nature's way of recycling nutrients.",
    "Different plants need different soil conditions."
  ];

  useEffect(() => {
    if (showTip) {
      const randomTip = tips[Math.floor(Math.random() * tips.length)];
      setCurrentTip(randomTip);
    }
  }, [showTip]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getMascotEmoji = () => {
    switch (mood) {
      case 'excited':
        return '🌟';
      case 'thinking':
        return '🤔';
      case 'celebrating':
        return '🎉';
      default:
        return '🌱';
    }
  };

  const getMascotExpression = () => {
    switch (mood) {
      case 'excited':
        return '😊';
      case 'thinking':
        return '🤔';
      case 'celebrating':
        return '🥳';
      default:
        return '😊';
    }
  };

  return (
    <div className="flex justify-center mb-6" data-testid="mascot-container">
      <div className="relative">
        {/* Main mascot character */}
        <div 
          className={`w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mascot-bounce shadow-2xl ${
            isAnimating ? 'animate-pulse' : ''
          }`}
          data-testid="mascot-main"
        >
          <div className="text-6xl mascot-wink" data-testid="mascot-emoji">
            {getMascotEmoji()}
          </div>
        </div>
        
        {/* Mood indicator */}
        <div 
          className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse"
          data-testid="mascot-mood"
        >
          <span className="text-xs">{getMascotExpression()}</span>
        </div>
        
        {/* Speech bubble */}
        {(message || currentTip) && (
          <div 
            className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 translate-y-full"
            data-testid="mascot-speech-bubble"
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg border border-border max-w-xs">
              {/* Speech bubble arrow */}
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-white dark:border-b-gray-800"></div>
              
              <p className="text-sm text-foreground text-center">
                {message || currentTip}
              </p>
            </div>
          </div>
        )}
        
        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-2 left-2 w-2 h-2 bg-green-400 rounded-full animate-ping opacity-75"></div>
          <div className="absolute top-8 right-4 w-1 h-1 bg-yellow-400 rounded-full animate-pulse delay-300"></div>
          <div className="absolute bottom-4 left-8 w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-500"></div>
        </div>
      </div>
    </div>
  );
}

export default Mascot;

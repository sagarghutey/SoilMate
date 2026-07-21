import { useState, useCallback } from 'react';
import { SoilAnalysis } from '@/types/soil';
import { soilProcessor } from '@/lib/image-processing';
import { storageService } from '@/lib/storage';

export interface SoilAnalysisState {
  analysis: SoilAnalysis | null;
  isAnalyzing: boolean;
  error: string | null;
}

export function useSoilAnalysis() {
  const [state, setState] = useState<SoilAnalysisState>({
    analysis: null,
    isAnalyzing: false,
    error: null
  });

  const analyzeImage = useCallback(async (imageData: string | File) => {
    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));
    
    try {
      const analysis = await soilProcessor.analyzeImage(imageData);
      
      setState(prev => ({ 
        ...prev, 
        analysis, 
        isAnalyzing: false 
      }));
      
      return analysis;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Analysis failed';
      setState(prev => ({ 
        ...prev, 
        isAnalyzing: false, 
        error: errorMessage 
      }));
      throw error;
    }
  }, []);

  const saveAnalysis = useCallback((analysis: SoilAnalysis, notes?: string) => {
    try {
      storageService.addSoilTest(analysis, undefined, notes);
      
      // Check for achievements
      const progress = storageService.getUserProgress();
      
      // First soil test achievement
      if (progress.soilTestsCount === 1) {
        storageService.addAchievement(
          'soil-explorer', 
          'Soil Explorer', 
          'Completed your first soil test'
        );
      }
      
      // High score achievement
      if (analysis.overallScore >= 9) {
        storageService.addAchievement(
          'expert', 
          'Soil Expert', 
          'Achieved a soil score of 9 or higher'
        );
      }
      
      // Multiple tests achievement
      if (progress.soilTestsCount >= 5) {
        storageService.addAchievement(
          'green-thumb', 
          'Green Thumb', 
          'Completed 5 soil tests'
        );
      }
      
    } catch (error) {
      console.error('Failed to save analysis:', error);
    }
  }, []);

  const clearAnalysis = useCallback(() => {
    setState(prev => ({ ...prev, analysis: null, error: null }));
  }, []);

  return {
    state,
    analyzeImage,
    saveAnalysis,
    clearAnalysis
  };
}

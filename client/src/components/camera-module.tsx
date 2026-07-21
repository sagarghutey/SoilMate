import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCamera } from '@/hooks/use-camera';
import { useSoilAnalysis } from '@/hooks/use-soil-analysis';
import { useLanguage } from '@/lib/language';
import { Camera, Upload, ArrowRight, Loader2, SkipForward } from 'lucide-react';
import { SoilAnalysisResults } from './soil-analysis';

export function CameraModule() {
  const { t } = useLanguage();
  const { state: cameraState, videoRef, startCamera, stopCamera, capturePhoto } = useCamera();
  const { state: analysisState, analyzeImage, saveAnalysis } = useSoilAnalysis();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [showSkipOption, setShowSkipOption] = useState(false);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // Listen for reset signals
  useEffect(() => {
    const handleReset = () => {
      setCapturedImage(null);
      setShowSkipOption(false);
      stopCamera();
    };

    const checkForReset = () => {
      const resetSignal = localStorage.getItem('soilmate-reset-analysis');
      if (resetSignal) {
        handleReset();
        localStorage.removeItem('soilmate-reset-analysis');
      }
    };

    checkForReset();
    window.addEventListener('storage', checkForReset);
    return () => window.removeEventListener('storage', checkForReset);
  }, [stopCamera]);

  const handleCapturePhoto = async () => {
    try {
      const imageData = await capturePhoto();
      setCapturedImage(imageData);
      await analyzeImage(imageData);
    } catch (error) {
      console.error('Failed to capture photo:', error);
    }
  };

  const handleUploadPhoto = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const imageData = e.target?.result as string;
          setCapturedImage(imageData);
          await analyzeImage(file);
        };
        reader.readAsDataURL(file);
      } catch (error) {
        console.error('Failed to upload photo:', error);
      }
    }
  };

  const handleSaveAnalysis = () => {
    if (analysisState.analysis) {
      saveAnalysis(analysisState.analysis);
    }
  };

  const handleStartOver = () => {
    setCapturedImage(null);
    setShowSkipOption(false);
    stopCamera();
  };

  const handleSkipPhoto = () => {
    // Scroll to questionnaire section
    document.getElementById('questionnaire-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Card className="rounded-2xl shadow-lg border border-border" data-testid="camera-module">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-foreground mb-2 flex items-center justify-center space-x-2">
          <Camera className="text-primary" />
          <span>{t('captureSoilSample')}</span>
        </CardTitle>
        <p className="text-muted-foreground">
          Take a photo of your soil to analyze its health and characteristics
        </p>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Camera/Image Area */}
          <div className="space-y-4">
            <div className="relative bg-muted rounded-xl overflow-hidden viewfinder min-h-[300px] flex items-center justify-center">
              {cameraState.isActive && !capturedImage ? (
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                  muted
                  data-testid="camera-video"
                />
              ) : capturedImage ? (
                <img
                  src={capturedImage}
                  alt="Captured soil sample"
                  className="w-full h-full object-cover"
                  data-testid="captured-image"
                />
              ) : (
                <div className="text-center p-8">
                  <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Camera preview will appear here</p>
                </div>
              )}
              
              {cameraState.isLoading && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-white animate-spin" />
                </div>
              )}
            </div>

            {/* Camera Controls */}
            <div className="flex flex-wrap gap-3 justify-center">
              {!cameraState.isActive && !capturedImage ? (
                <>
                  <Button
                    onClick={startCamera}
                    disabled={cameraState.isLoading}
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center space-x-2 shadow-lg"
                    data-testid="button-start-camera"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Start Camera</span>
                  </Button>
                  
                  <label htmlFor="upload-photo">
                    <Button
                      variant="secondary"
                      className="px-6 py-3 rounded-xl font-medium flex items-center space-x-2 cursor-pointer"
                      asChild
                      data-testid="button-upload-photo"
                    >
                      <span>
                        <Upload className="w-4 h-4" />
                        <span>{t('uploadPhoto')}</span>
                      </span>
                    </Button>
                  </label>
                  <input
                    id="upload-photo"
                    type="file"
                    accept="image/*"
                    onChange={handleUploadPhoto}
                    className="hidden"
                    data-testid="input-upload-photo"
                  />
                  
                  <Button
                    onClick={handleSkipPhoto}
                    variant="outline"
                    className="px-6 py-3 rounded-xl font-medium flex items-center space-x-2 border-dashed border-2"
                    data-testid="button-skip-photo"
                  >
                    <SkipForward className="w-4 h-4" />
                    <span>Skip Photo & Use Questionnaire</span>
                  </Button>
                </>
              ) : cameraState.isActive ? (
                <>
                  <Button
                    onClick={handleCapturePhoto}
                    disabled={analysisState.isAnalyzing}
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center space-x-2 shadow-lg"
                    data-testid="button-capture-photo"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{t('capturePhoto')}</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={stopCamera}
                    className="px-6 py-3 rounded-xl font-medium flex items-center space-x-2"
                    data-testid="button-stop-camera"
                  >
                    <span>Cancel</span>
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleStartOver}
                  variant="outline"
                  className="px-6 py-3 rounded-xl font-medium flex items-center space-x-2"
                  data-testid="button-start-over"
                >
                  <span>Take Another Photo</span>
                </Button>
              )}
              
              <Button
                variant="ghost"
                className="bg-muted text-muted-foreground px-6 py-3 rounded-xl font-medium hover:bg-muted/90 transition-colors flex items-center space-x-2"
                data-testid="button-skip-photo"
              >
                <ArrowRight className="w-4 h-4" />
                <span>{t('skipPhoto')}</span>
              </Button>
            </div>

            {cameraState.error && (
              <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                <p className="text-destructive text-sm">{cameraState.error}</p>
              </div>
            )}
          </div>

          {/* Analysis Results */}
          <div className="space-y-6">
            {analysisState.isAnalyzing ? (
              <div className="bg-accent/10 rounded-xl p-6 border border-accent/20 text-center">
                <Loader2 className="w-8 h-8 text-accent mx-auto mb-4 animate-spin" />
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  Analyzing Soil Sample...
                </h4>
                <p className="text-muted-foreground">
                  Please wait while we process your soil image
                </p>
              </div>
            ) : analysisState.analysis ? (
              <SoilAnalysisResults 
                analysis={analysisState.analysis} 
                onSave={handleSaveAnalysis}
              />
            ) : (
              <div className="bg-muted/50 rounded-xl p-6 text-center">
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {t('soilAnalysisResults')}
                </h4>
                <p className="text-muted-foreground">
                  Capture or upload a soil photo to see analysis results
                </p>
              </div>
            )}

            {analysisState.error && (
              <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                <p className="text-destructive text-sm">{analysisState.error}</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

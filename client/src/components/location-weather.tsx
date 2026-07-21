import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLocation } from '@/hooks/use-location';
import { useLanguage } from '@/lib/language';
import { weatherService } from '@/lib/weather-api';
import { WeatherData } from '@/types/soil';
import { MapPin, Cloud, Loader2, Lightbulb } from 'lucide-react';

export function LocationWeather() {
  const { t } = useLanguage();
  const { state: locationState, getCurrentLocation } = useLocation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  useEffect(() => {
    if (locationState.location) {
      fetchWeather();
    }
  }, [locationState.location]);

  const fetchWeather = async () => {
    if (!locationState.location) return;
    
    setWeatherLoading(true);
    setWeatherError(null);
    
    try {
      const weatherData = await weatherService.getWeatherByLocation(
        locationState.location.latitude,
        locationState.location.longitude
      );
      setWeather(weatherData);
    } catch (error) {
      setWeatherError(error instanceof Error ? error.message : 'Failed to fetch weather');
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleGetLocation = async () => {
    try {
      await getCurrentLocation();
    } catch (error) {
      console.error('Failed to get location:', error);
    }
  };

  const getWeatherIcon = (condition: string): string => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('sun') || lowerCondition.includes('clear')) return '☀️';
    if (lowerCondition.includes('cloud')) return '☁️';
    if (lowerCondition.includes('rain')) return '🌧️';
    if (lowerCondition.includes('snow')) return '❄️';
    if (lowerCondition.includes('thunder')) return '⛈️';
    return '🌤️';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-testid="location-weather">
      {/* Location Card */}
      <Card className="rounded-2xl shadow-lg border border-border">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-foreground flex items-center space-x-2">
            <MapPin className="text-primary" />
            <span>{t('yourLocation')}</span>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {locationState.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 text-primary animate-spin mr-2" />
              <span className="text-muted-foreground">Getting your location...</span>
            </div>
          ) : locationState.location ? (
            <>
              <div className="flex items-center space-x-3" data-testid="location-info">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {locationState.location.address?.split(',')[0] || 'Your Location'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {locationState.location.latitude.toFixed(4)}°N, {locationState.location.longitude.toFixed(4)}°W
                  </p>
                </div>
              </div>
              
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Regional Soil Characteristics</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Varied soil composition depending on local geology</li>
                  <li>• Climate-adapted soil microorganisms</li>
                  <li>• Local drainage patterns influence soil moisture</li>
                  <li>• Regional pH levels may vary</li>
                </ul>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Enable location access to get local soil insights</p>
              <Button 
                onClick={handleGetLocation}
                className="bg-primary text-primary-foreground"
                data-testid="button-get-location"
              >
                Get My Location
              </Button>
            </div>
          )}
          
          {locationState.error && (
            <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <p className="text-destructive text-sm">{locationState.error}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Weather Card */}
      <Card className="rounded-2xl shadow-lg border border-border">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-foreground flex items-center space-x-2">
            <Cloud className="text-accent" />
            <span>{t('weatherConditions')}</span>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {weatherLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 text-accent animate-spin mr-2" />
              <span className="text-muted-foreground">Loading weather data...</span>
            </div>
          ) : weather ? (
            <>
              <div className="flex items-center justify-between" data-testid="weather-info">
                <div className="flex items-center space-x-3">
                  <div className="text-4xl">
                    {getWeatherIcon(weather.condition)}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{weather.temperature}°C</p>
                    <p className="text-sm text-muted-foreground capitalize">{weather.condition}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Humidity</p>
                  <p className="text-lg font-bold text-accent">{weather.humidity}%</p>
                </div>
              </div>

              <div className="bg-accent/10 rounded-lg p-4 border border-accent/20">
                <h4 className="font-medium text-foreground mb-2 flex items-center space-x-2">
                  <Lightbulb className="w-4 h-4 text-accent" />
                  <span>{t('todaysTip')}</span>
                </h4>
                <p className="text-sm text-muted-foreground">
                  {weatherService.generateWeatherBasedTip(weather)}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <Cloud className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Get your location first to see weather conditions</p>
              {!locationState.location && (
                <Button 
                  onClick={handleGetLocation}
                  variant="outline"
                  data-testid="button-get-location-for-weather"
                >
                  Enable Location
                </Button>
              )}
            </div>
          )}
          
          {weatherError && (
            <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <p className="text-destructive text-sm">{weatherError}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

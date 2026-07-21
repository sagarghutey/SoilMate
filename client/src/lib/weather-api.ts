import { WeatherData } from "@/types/soil";

export class WeatherService {
  private apiKey: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY || 
                   import.meta.env.VITE_WEATHER_API_KEY || 
                   "demo_key";
  }

  async getWeatherByLocation(latitude: number, longitude: number): Promise<WeatherData> {
    try {
      const response = await fetch(`/api/weather/${latitude}/${longitude}`);
      
      if (!response.ok) {
        throw new Error(`Weather API error: ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch weather data:', error);
      throw new Error('Unable to fetch weather information. Please try again later.');
    }
  }

  async getCurrentLocationWeather(): Promise<WeatherData> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const weather = await this.getWeatherByLocation(
              position.coords.latitude,
              position.coords.longitude
            );
            resolve(weather);
          } catch (error) {
            reject(error);
          }
        },
        (error) => {
          reject(new Error(`Location access denied: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }

  generateWeatherBasedTip(weather: WeatherData): string {
    const { temperature, humidity, condition } = weather;
    
    if (temperature > 30) {
      return "High temperature today! Water your plants early morning or evening to prevent evaporation.";
    }
    
    if (temperature < 10) {
      return "Cool weather today. Consider protecting sensitive plants and avoid overwatering.";
    }
    
    if (humidity > 80) {
      return "High humidity levels - perfect for soil testing! Your readings will be more accurate today.";
    }
    
    if (humidity < 30) {
      return "Low humidity today. Your soil may dry out faster - consider mulching to retain moisture.";
    }
    
    if (condition.toLowerCase().includes('rain')) {
      return "Rainy weather ahead! Great time to collect soil samples after the rain settles.";
    }
    
    if (condition.toLowerCase().includes('sun')) {
      return "Sunny weather is perfect for most gardening activities. Great day for planting!";
    }
    
    return "Perfect weather conditions for gardening activities and soil analysis!";
  }
}

export const weatherService = new WeatherService();

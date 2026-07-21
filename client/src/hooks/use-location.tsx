import { useState, useCallback } from 'react';
import { LocationData } from '@/types/soil';

export interface LocationState {
  location: LocationData | null;
  isLoading: boolean;
  error: string | null;
  hasPermission: boolean;
}

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    location: null,
    isLoading: false,
    error: null,
    hasPermission: false
  });

  const getCurrentLocation = useCallback((): Promise<LocationData> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser'));
        return;
      }

      setState(prev => ({ ...prev, isLoading: true, error: null }));

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            
            // Try to get address from reverse geocoding
            let address: string | undefined;
            try {
              const response = await fetch(
                `https://api.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
              );
              if (response.ok) {
                const data = await response.json();
                address = data.display_name;
              }
            } catch (error) {
              console.warn('Reverse geocoding failed:', error);
            }

            const locationData: LocationData = {
              latitude,
              longitude,
              address
            };

            setState(prev => ({ 
              ...prev, 
              location: locationData, 
              isLoading: false, 
              hasPermission: true 
            }));
            
            resolve(locationData);
          } catch (error) {
            const errorMessage = 'Failed to process location data';
            setState(prev => ({ 
              ...prev, 
              isLoading: false, 
              error: errorMessage 
            }));
            reject(new Error(errorMessage));
          }
        },
        (error) => {
          let errorMessage = 'Failed to get location';
          
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied by user';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out';
              break;
          }

          setState(prev => ({ 
            ...prev, 
            isLoading: false, 
            error: errorMessage,
            hasPermission: false 
          }));
          
          reject(new Error(errorMessage));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }, []);

  const checkLocationPermission = useCallback(async () => {
    try {
      const permission = await navigator.permissions.query({ name: 'geolocation' });
      setState(prev => ({ 
        ...prev, 
        hasPermission: permission.state === 'granted' 
      }));
      return permission.state === 'granted';
    } catch (error) {
      console.error('Permission check failed:', error);
      return false;
    }
  }, []);

  return {
    state,
    getCurrentLocation,
    checkLocationPermission
  };
}

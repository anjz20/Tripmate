import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type LocationErrorType =
  | 'PERMISSION_DENIED'
  | 'POSITION_UNAVAILABLE'
  | 'TIMEOUT'
  | 'UNKNOWN';

export interface LocationResult {
  coords?: Coordinates;
  error?: LocationErrorType;
  message?: string;
}

export const requestLocationPermission = async (): Promise<boolean> => {
  if (Platform.OS !== 'android') {
    return true;
  }

  try {
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
    ]);

    return (
      granted[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] ===
        PermissionsAndroid.RESULTS.GRANTED ||
      granted[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION] ===
        PermissionsAndroid.RESULTS.GRANTED
    );
  } catch {
    return false;
  }
};

export const getCurrentLocation = async (): Promise<LocationResult> => {
  const hasPermission = await requestLocationPermission();
  if (!hasPermission) {
    return {
      error: 'PERMISSION_DENIED',
      message: 'Location permission was denied. You can still browse or pick a city manually.',
    };
  }

  return new Promise((resolve) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve({
          coords: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
        });
      },
      (err) => {
        if (err.code === 1) {
          resolve({ error: 'PERMISSION_DENIED', message: 'Location permission denied.' });
        } else if (err.code === 2) {
          resolve({ error: 'POSITION_UNAVAILABLE', message: 'Location services are disabled.' });
        } else if (err.code === 3) {
          resolve({ error: 'TIMEOUT', message: 'GPS request timed out.' });
        } else {
          resolve({ error: 'UNKNOWN', message: err.message || 'Unable to get location.' });
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 }
    );
  });
};

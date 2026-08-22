import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

export async function coordinates(): Promise<{
  latitude: number;
  longitude: number;
}> {
  if (Platform.OS === 'android') {
    const persmission = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location permission',
        message:
          'Weatherly uses your location for local weather, maps and news.',
        buttonPositive: 'Allow',
      }
    );
    if (persmission !== PermissionsAndroid.RESULTS.GRANTED) {
      throw new Error(
        'Location permission denied. Search for a city instead.'
      );
    }
  }

  return new Promise((ok, no) =>
    Geolocation.getCurrentPosition(
      (x) => ok(x.coords),
      () =>
        no(
          new Error(
            'Could not find your location. Search for a city instead.'
          )
        ),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    )
  );
}
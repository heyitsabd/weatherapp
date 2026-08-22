# Weatherly

React Native CLI + TypeScript weather app with current-location weather, city search, a selectable five-day forecast, maps, location-based articles, and locally saved favourites.

## Setup

1. Install Node.js 22+, Android Studio/JDK 17 (and Xcode/CocoaPods for iOS).
2. Run `npm install`.
3. For iOS, run `cd ios && bundle exec pod install && cd ..`.
4. Start Metro with `npm start`.
5. Run `npm run android` or `npm run ios`.

Location permission is requested at runtime. Weather/geocoding use Open-Meteo and need no key. For live news, copy `src/config/env.example.ts` to `src/config/env.ts` and replace the placeholder with a NewsAPI key. The local credential file is ignored by Git.

For production Google Maps builds, add your Maps SDK key using the standard `react-native-maps` Android/iOS configuration.

## Structure

```text
src/
  assets/       Static assets
  screens/      App screens
  navigation/   Bottom tabs
  services/     APIs and location access
  components/   Shared UI
  hooks/        Typed Redux hooks
  types/        Domain models
  redux/        Global state and favourites
  utils/        Presentation helpers
```

## Checks and APK

Run `npm run lint` and `npm test`. After configuring release signing, run `cd android && gradlew assembleRelease`; the APK is created in `android/app/build/outputs/apk/release/`.

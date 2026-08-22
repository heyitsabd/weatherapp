import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeScreen } from '../screens/HomeScreen';
import { MapScreen } from '../screens/MapScreen';
import { ArticlesScreen } from '../screens/ArticlesScreen';
import { FavouritesScreen } from '../screens/FavouritesScreen';

const Tabs = createBottomTabNavigator();

const icons: Record<string, string> = {
  Weather: '☀️',
  Map: '🗺️',
  Articles: '📰',
  Favourites: '⭐',
};

export const AppNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <NavigationContainer>
      <Tabs.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#0c6e91',
          tabBarInactiveTintColor: '#968d71',
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            height: 56 + insets.bottom,
            paddingTop: 7,
            paddingBottom: Math.max(insets.bottom, 8),
          },
          tabBarIcon: () => (
            <Text style={{ fontSize: 20 }}>{icons[route.name]}</Text>
          ),
        })}>
        <Tabs.Screen name="Weather" component={HomeScreen} />
        <Tabs.Screen name="Map" component={MapScreen} />
        <Tabs.Screen name="Articles" component={ArticlesScreen} />
        <Tabs.Screen name="Favourites" component={FavouritesScreen} />
      </Tabs.Navigator>
    </NavigationContainer>
  );
};

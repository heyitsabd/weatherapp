import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Empty, Screen } from '../components/ui';
import { useAppSelector } from '../hooks/redux';

export const MapScreen = () => {
  const l = useAppSelector((x) => x.weather.location);

  return (
    <Screen>
      {!l ? (
        <Empty text="Choose a location on the Weather tab first." />
      ) : (
        <View style={{ flex: 1 }}>
          <MapView
            style={StyleSheet.absoluteFill}
            region={{
              latitude: l.latitude,
              longitude: l.longitude,
              latitudeDelta: 0.12,
              longitudeDelta: 0.12,
            }}
            showsUserLocation>
            <Marker coordinate={l} title={l.name} description={l.country} />
          </MapView>
          <View style={s.label}>
            <Text style={s.name}>{l.name}</Text>
            <Text style={s.country}>{l.country}</Text>
          </View>
        </View>
      )}
    </Screen>
  );
};

const s = StyleSheet.create({
  label: {
    position: 'absolute',
    top: 18,
    left: 18,
    right: 18,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    elevation: 6,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#102a43',
  },
  country: {
    color: '#708090',
  },
});
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Empty, Screen } from '../components/ui';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { loadLocation } from '../redux/store';

export const FavouritesScreen = () => {
  const favourites = useAppSelector((x) => x.weather.favourites);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();

  return (
    <Screen>
      <View style={s.head}>
        <Text style={s.title}>Favourite locations</Text>
        <Text style={s.sub}>Saved on this device</Text>
      </View>
      {!favourites.length ? (
        <Empty text="No favourites yet. Tap the star on a weather card to save one." />
      ) : (
        <FlatList
          contentContainerStyle={s.list}
          data={favourites}
          keyExtractor={(x) => `${x.latitude}-${x.longitude}`}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={s.row}
              onPress={() => {
                dispatch(loadLocation(item));
                navigation.navigate('Weather');
              }}>
              <View>
                <Text style={s.name}>{item.name}</Text>
                <Text style={s.country}>{item.country}</Text>
              </View>
              <Text style={s.arrow}>›</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </Screen>
  );
};

const s = StyleSheet.create({
  head: {
    backgroundColor: '#081b33',
    padding: 20,
  },
  title: {
    color: 'white',
    fontSize: 25,
    fontWeight: '800',
  },
  sub: {
    color: '#9ed6e8',
  },
  list: {
    padding: 16,
    gap: 10,
  },
  row: {
    padding: 18,
    backgroundColor: 'white',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#102a43',
  },
  country: {
    color: '#708090',
  },
  arrow: {
    fontSize: 32,
    color: '#168aad',
  },
});
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Empty, Screen } from '../components/ui';
import { useAppSelector } from '../hooks/redux';
import { articlesFor } from '../services/api';
import { Article } from '../types/weather';

export const ArticlesScreen = () => {
  const l = useAppSelector((x) => x.weather.location);
  const [a, setA] = useState<Article[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (l) {
      setBusy(true);
      articlesFor(l)
        .then(setA)
        .catch(() => setA([]))
        .finally(() => setBusy(false));
    }
  }, [l]);

  return (
    <Screen>
      <View style={s.head}>
        <Text style={s.title}>Weather stories</Text>
        <Text style={s.sub}>{l ? `For ${l.name}` : 'Choose a location first'}</Text>
      </View>
      {busy ? (
        <ActivityIndicator style={{ flex: 1 }} size="large" color="#168aad" />
      ) : !l ? (
        <Empty text="Choose a location on the Weather tab first." />
      ) : (
        <FlatList
          contentContainerStyle={s.list}
          data={a}
          keyExtractor={(x) => x.url}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={s.card}
              onPress={() => Linking.openURL(item.url)}>
              {item.image ? (
                <Image source={{ uri: item.image }} style={s.image} />
              ) : (
                <View style={s.blank}>
                  <Text style={{ fontSize: 42 }}>☁️</Text>
                </View>
              )}
              <View style={s.copy}>
                <Text style={s.source}>{item.source}</Text>
                <Text style={s.itemTitle}>{item.title}</Text>
                <Text numberOfLines={3} style={s.desc}>
                  {item.description}
                </Text>
              </View>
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
    gap: 14,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    overflow: 'hidden',
  },
  image: {
    height: 160,
    width: '100%',
  },
  blank: {
    height: 110,
    backgroundColor: '#dff3fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    padding: 16,
  },
  source: {
    fontSize: 12,
    color: '#168aad',
    fontWeight: '800',
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#102a43',
    marginVertical: 6,
  },
  desc: {
    color: '#607080',
    lineHeight: 20,
  },
});
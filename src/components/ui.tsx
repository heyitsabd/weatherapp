import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { searchLocations } from '../services/api';
import { Location } from '../types/weather';

export const Screen = ({ children }: React.PropsWithChildren) => (
  <SafeAreaView edges={['top']} style={s.safe}>
    <View style={s.body}>{children}</View>
  </SafeAreaView>
);

export const Empty = ({
  loading,
  text,
  retry,
}: {
  loading?: boolean;
  text?: string;
  retry?: () => void;
}) => (
  <View style={s.empty}>
    {loading ? (
      <ActivityIndicator size="large" color="#168aad" />
    ) : (
      <>
        <Text style={s.emptyText}>{text || 'No data yet.'}</Text>
        {retry && (
          <TouchableOpacity style={s.retry} onPress={retry}>
            <Text style={s.retryText}>Try again</Text>
          </TouchableOpacity>
        )}
      </>
    )}
  </View>
);

export const Search = ({ select }: { select: (l: Location) => void }) => {
  const [q, setQ] = useState('');
  const [items, setItems] = useState<Location[]>([]);

  useEffect(() => {
    const id = setTimeout(() => {
      if (q.trim().length > 2) {
        searchLocations(q)
          .then(setItems)
          .catch(() => setItems([]));
      } else {
        setItems([]);
      }
    }, 350);

    return () => clearTimeout(id);
  }, [q]);

  return (
    <View style={s.search}>
      <TextInput
        style={s.input}
        placeholder="Search city or location"
        placeholderTextColor="#789"
        value={q}
        onChangeText={setQ}
      />
      <FlatList
        keyboardShouldPersistTaps="handled"
        style={s.results}
        data={items}
        keyExtractor={(x) => `${x.latitude}-${x.longitude}`}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={s.result}
            onPress={() => {
              select(item);
              setQ('');
              setItems([]);
            }}>
            <Text style={s.resultName}>{item.name}</Text>
            <Text style={s.resultCountry}>{item.country}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#081b33',
  },
  body: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  emptyText: {
    fontSize: 16,
    color: '#526170',
    textAlign: 'center',
  },
  retry: {
    marginTop: 16,
    backgroundColor: '#168aad',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 12,
  },
  retryText: {
    color: 'white',
    fontWeight: '800',
  },
  search: {
    zIndex: 5,
  },
  input: {
    height: 50,
    margin: 16,
    marginBottom: 0,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    color: '#123',
    borderRadius: 16,
    fontSize: 16,
  },
  results: {
    position: 'absolute',
    top: 66,
    left: 16,
    right: 16,
    maxHeight: 280,
    backgroundColor: 'white',
    borderRadius: 14,
    elevation: 9,
  },
  result: {
    padding: 14,
    borderBottomColor: '#edf1f5',
    borderBottomWidth: 1,
  },
  resultName: {
    fontWeight: '800',
    color: '#102a43',
  },
  resultCountry: {
    color: '#708090',
    marginTop: 2,
  },
});
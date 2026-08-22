import React, { useEffect, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Empty, Screen, Search } from '../components/ui';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  loadCurrent,
  loadFavourites,
  loadLocation,
  toggleFavourite,
} from '../redux/store';
import { dayLabel, weatherInfo } from '../utils/weather';

export const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const s = useAppSelector((x) => x.weather);
  const [detail, setDetail] = useState<any>();

  useEffect(() => {
    dispatch(loadFavourites());
    dispatch(loadCurrent());
  }, [dispatch]);

  if (!s.location || !s.weather) {
    return (
      <Screen>
        <Search select={(x) => dispatch(loadLocation(x))} />
        <Empty
          loading={s.loading}
          text={s.error}
          retry={() => dispatch(loadCurrent())}
        />
      </Screen>
    );
  }

  const w = s.weather.current;
  const info = weatherInfo(w.code, w.isDay);
  const saved = s.favourites.some(
    (x) =>
      x.latitude === s.location!.latitude &&
      x.longitude === s.location!.longitude
  );

  return (
    <Screen>
      <Search select={(x) => dispatch(loadLocation(x))} />
      <ScrollView contentContainerStyle={st.content}>
        <View style={st.card}>
          <View style={st.top}>
            <View>
              <Text style={st.place}>{s.location.name}</Text>
              <Text style={st.country}>{s.location.country}</Text>
            </View>
            <TouchableOpacity onPress={() => dispatch(toggleFavourite())}>
              <Text style={st.star}>{saved ? '★' : '☆'}</Text>
            </TouchableOpacity>
          </View>
          <View style={st.main}>
            <Text style={st.icon}>{info.icon}</Text>
            <View>
              <Text style={st.temp}>{Math.round(w.temperature)}°</Text>
              <Text style={st.condition}>{info.label}</Text>
            </View>
          </View>
          <View style={st.stats}>
            <Stat a={`${Math.round(w.apparent)}°`} b="Feels like" />
            <Stat a={`${w.humidity}%`} b="Humidity" />
            <Stat a={`${Math.round(w.wind)} km/h`} b="Wind" />
          </View>
        </View>

        <View style={st.heading}>
          <Text style={st.title}>5-day forecast</Text>
          <TouchableOpacity onPress={() => dispatch(loadCurrent())}>
            <Text style={st.locate}>⌖ My location</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={st.days}>
          {s.weather.forecast.map((x) => (
            <TouchableOpacity
              key={x.date}
              style={st.day}
              onPress={() => setDetail(x)}>
              <Text style={st.dayName}>{dayLabel(x.date)}</Text>
              <Text style={st.dayIcon}>{weatherInfo(x.code).icon}</Text>
              <Text style={st.high}>{Math.round(x.max)}°</Text>
              <Text style={st.low}>{Math.round(x.min)}°</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>

      <Modal transparent visible={!!detail} animationType="fade">
        <TouchableOpacity
          activeOpacity={1}
          style={st.overlay}
          onPress={() => setDetail(undefined)}>
          <View style={st.dialog}>
            <Text style={st.dialogTitle}>
              {detail && dayLabel(detail.date)}
            </Text>
            <Text style={st.dialogIcon}>
              {detail && weatherInfo(detail.code).icon}
            </Text>
            <Text style={st.dialogText}>
              {detail && weatherInfo(detail.code).label}
            </Text>
            <Text style={st.dialogText}>
              High {detail?.max}° • Low {detail?.min}°
            </Text>
            <Text style={st.dialogText}>
              Rain {detail?.rain}% • Wind {detail?.wind} km/h
            </Text>
          </View>
        </TouchableOpacity>
      </Modal>
    </Screen>
  );
};

const Stat = ({ a, b }: { a: string; b: string }) => (
  <View style={st.stat}>
    <Text style={st.statA}>{a}</Text>
    <Text style={st.statB}>{b}</Text>
  </View>
);

const st = StyleSheet.create({
  content: {
    paddingBottom: 24,
  },
  card: {
    margin: 16,
    padding: 20,
    borderRadius: 24,
    backgroundColor: '#0c6e91',
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  place: {
    fontSize: 25,
    color: 'white',
    fontWeight: '800',
  },
  country: {
    color: '#d6f1fa',
  },
  star: {
    fontSize: 32,
    color: '#ffd166',
  },
  main: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
    marginVertical: 20,
  },
  icon: {
    fontSize: 68,
  },
  temp: {
    fontSize: 60,
    lineHeight: 66,
    color: 'white',
    fontWeight: '300',
  },
  condition: {
    color: 'white',
    fontSize: 17,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: '#ffffff18',
    borderRadius: 16,
    padding: 14,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statA: {
    color: 'white',
    fontWeight: '800',
  },
  statB: {
    color: '#cfeaf3',
    fontSize: 12,
    marginTop: 3,
  },
  heading: {
    marginHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#102a43',
  },
  locate: {
    color: '#0c6e91',
    fontWeight: '800',
  },
  days: {
    padding: 16,
    gap: 10,
  },
  day: {
    width: 88,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 18,
  },
  dayName: {
    color: '#526170',
    fontWeight: '700',
  },
  dayIcon: {
    fontSize: 30,
    marginVertical: 8,
  },
  high: {
    fontSize: 18,
    color: '#102a43',
    fontWeight: '800',
  },
  low: {
    color: '#789',
  },
  overlay: {
    flex: 1,
    backgroundColor: '#0008',
    justifyContent: 'center',
    padding: 28,
  },
  dialog: {
    backgroundColor: 'white',
    padding: 28,
    alignItems: 'center',
    borderRadius: 24,
  },
  dialogTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#102a43',
  },
  dialogIcon: {
    fontSize: 64,
    margin: 12,
  },
  dialogText: {
    fontSize: 16,
    color: '#526170',
    marginTop: 7,
  },
});
import { Article, Location, Weather } from '../types/weather';
import { NEWS_API_KEY } from '../config/env';

const json = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Service unavailable. Please try again.');
  return res.json();
};

export async function searchLocations(q: string): Promise<Location[]> {
  const data = await json(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      q
    )}&count=8&language=en&format=json`
  );
  return (data.results || []).map((x: any) => ({
    name: x.name,
    country: x.country,
    latitude: x.latitude,
    longitude: x.longitude,
  }));
}

export async function weatherFor(l: Location): Promise<Weather> {
  const c =
    'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m';
  const dy =
    'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max';
  const d = await json(
    `https://api.open-meteo.com/v1/forecast?latitude=${l.latitude}&longitude=${l.longitude}&current=${c}&daily=${dy}&forecast_days=6&timezone=auto`
  );

  return {
    current: {
      temperature: d.current.temperature_2m,
      apparent: d.current.apparent_temperature,
      humidity: d.current.relative_humidity_2m,
      wind: d.current.wind_speed_10m,
      code: d.current.weather_code,
      isDay: !!d.current.is_day,
    },
    forecast: d.daily.time.slice(1).map((date: string, i: number) => ({
      date,
      code: d.daily.weather_code[i + 1],
      max: d.daily.temperature_2m_max[i + 1],
      min: d.daily.temperature_2m_min[i + 1],
      rain: d.daily.precipitation_probability_max[i + 1],
      wind: d.daily.wind_speed_10m_max[i + 1],
    })),
  };
}

export async function reverse(
  latitude: number,
  longitude: number
): Promise<Location> {
  try {
    const d = await json(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );
    return {
      name: d.city || d.locality || 'Current location',
      country: d.countryName,
      latitude,
      longitude,
    };
  } catch {
    return {
      name: 'Current location',
      latitude,
      longitude,
    };
  }
}

export async function articlesFor(l: Location): Promise<Article[]> {
  if (NEWS_API_KEY) {
    const d = await json(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(
        `${l.name} weather climate`
      )}&language=en&pageSize=10&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`
    );
    return d.articles.map((a: any) => ({
      title: a.title,
      description: a.description || 'Latest weather story',
      url: a.url,
      image: a.urlToImage,
      source: a.source.name,
    }));
  }

  return [
    {
      title: `Latest weather news for ${l.name}`,
      description:
        'Browse current weather headlines. Configure NEWS_API_KEY for live in-app headlines.',
      url: `https://www.google.com/search?q=${encodeURIComponent(
        `${l.name} weather news`
      )}`,
      source: 'Weather search',
    },
    {
      title: `Official weather guidance for ${l.country || l.name}`,
      description:
        'Find warnings and preparedness guidance from local meteorological sources.',
      url: `https://www.google.com/search?q=${encodeURIComponent(
        `${l.country || l.name} meteorological department`
      )}`,
      source: 'Local guidance',
    },
  ];
}

export const weatherInfo = (code: number, day = true) => {
  if (code === 0) return { label: 'Clear sky', icon: day ? '☀️' : '🌙' };
  if (code <= 3) return { label: 'Partly cloudy', icon: '⛅' };
  if (code <= 48) return { label: 'Foggy', icon: '🌫️' };
  if (code <= 67) return { label: 'Rain', icon: '🌧️' };
  if (code <= 77) return { label: 'Snow', icon: '🌨️' };
  if (code <= 82) return { label: 'Showers', icon: '🌦️' };
  return { label: 'Thunderstorm', icon: '⛈️' };
};

export const dayLabel = (date: string) =>
  new Intl.DateTimeFormat('en', { weekday: 'short', day: 'numeric' }).format(
    new Date(`${date}T12:00:00`)
  );
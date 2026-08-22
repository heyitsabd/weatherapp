export type Location = {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
};

export type Weather = {
  current: {
    temperature: number;
    apparent: number;
    humidity: number;
    wind: number;
    code: number;
    isDay: boolean;
  };
  forecast: {
    date: string;
    max: number;
    min: number;
    code: number;
    rain: number;
    wind: number;
  }[];
};

export type Article = {
  title: string;
  description: string;
  url: string;
  image?: string;
  source: string;
};
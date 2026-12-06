import { translate } from '../i18n/translate';

export interface WeatherData {
  temp: number;
  city: string;
  isDay: boolean;
  code: number;
}

interface OpenMeteoResponse {
  current_weather?: {
    temperature: number;
    is_day: number;
    weathercode: number;
  };
}

export async function fetchTampicoWeather(): Promise<WeatherData | null> {
  const res = await fetch(
    'https://api.open-meteo.com/v1/forecast?latitude=22.216&longitude=-97.85&current_weather=true&timezone=America%2FMonterrey',
  );
  if (!res.ok) return null;

  const data = (await res.json()) as OpenMeteoResponse;
  if (data?.current_weather) {
    return {
      temp: Math.round(data.current_weather.temperature),
      city: translate('dashboard.city'),
      isDay: data.current_weather.is_day === 1,
      code: data.current_weather.weathercode,
    };
  }
  return null;
}

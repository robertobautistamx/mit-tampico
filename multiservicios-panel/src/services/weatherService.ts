export interface WeatherData {
  temp: number;
  city: string;
  isDay: boolean;
  code: number;
}

export async function fetchTampicoWeather(): Promise<WeatherData | null> {
  const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=22.216&longitude=-97.85&current_weather=true&timezone=America%2FMonterrey');
  const data = await res.json();
  if (data && data.current_weather) {
    return {
      temp: Math.round(data.current_weather.temperature),
      city: 'Tampico, Tamps.',
      isDay: data.current_weather.is_day === 1,
      code: data.current_weather.weathercode,
    };
  }
  return null;
}

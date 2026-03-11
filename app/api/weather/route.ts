import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&current=temperature_2m,weathercode&timezone=Europe/London',
      { next: { revalidate: 1800 } }
    );
    const data = await res.json();
    const code: number = data.current.weathercode;
    const temp: number = Math.round(data.current.temperature_2m);

    const isRaining = [51,53,55,61,63,65,71,73,75,80,81,82,95,96,99].includes(code);
    const isSunny = [0,1].includes(code);

    let description = 'partly cloudy';
    if (code === 0) description = 'clear skies';
    else if (code === 1) description = 'mainly sunny';
    else if (code === 2) description = 'partly cloudy';
    else if (code === 3) description = 'overcast';
    else if ([45,48].includes(code)) description = 'foggy';
    else if ([51,53,55].includes(code)) description = 'drizzle';
    else if ([61,63,65].includes(code)) description = 'raining';
    else if ([80,81,82].includes(code)) description = 'rain showers';

    return NextResponse.json({ temp, description, isRaining, isSunny, city: 'London' });
  } catch {
    return NextResponse.json({ temp: 12, description: 'cloudy', isRaining: false, isSunny: false, city: 'London' });
  }
}

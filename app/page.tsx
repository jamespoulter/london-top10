'use client';

import { useEffect, useState } from 'react';

interface Tip {
  id: number;
  emoji: string;
  title: string;
  description: string;
  tags: string[];
  weatherScore: number;
}

const ALL_TIPS: Tip[] = [
  { id: 1, emoji: '🏰', title: 'Tower of London & Tower Bridge', description: "Step inside 1,000 years of history — see the Crown Jewels, then walk across the iconic bridge for a skyline shot you'll never delete.", tags: ['any'], weatherScore: 0 },
  { id: 2, emoji: '🎨', title: 'Free World-Class Museums', description: "The British Museum, V&A, and Tate Modern are completely free. Spend a rainy afternoon here and leave smarter than you arrived.", tags: ['rain'], weatherScore: 0 },
  { id: 3, emoji: '🌿', title: 'Hyde Park Morning Walk', description: "Hire a Boris bike and circle the Serpentine at golden hour. It's the closest London gets to a deep breath.", tags: ['sun'], weatherScore: 0 },
  { id: 4, emoji: '🍛', title: 'Borough Market', description: "London's oldest food market. Come hungry — salt beef sandwiches, Spanish ham, artisan cheese. It's chaos in the best way.", tags: ['rain', 'any'], weatherScore: 0 },
  { id: 5, emoji: '🍜', title: 'Brick Lane & Shoreditch', description: "East London's creative heartbeat. Street art, bagels, the best curry mile outside Bangladesh, and vintage shops you'll get lost in.", tags: ['sun', 'any'], weatherScore: 0 },
  { id: 6, emoji: '🚇', title: 'Get an Oyster Card', description: "Single tickets are a scam. Tap in, tap out, and the system caps your daily spend. Use contactless if you have it — same price.", tags: ['any'], weatherScore: 0 },
  { id: 7, emoji: '🎭', title: 'West End Show', description: "Book online in advance — half-price tickets at TKTS in Leicester Square. Hamilton, Les Mis, or the latest debut. Don't skip this.", tags: ['rain', 'any'], weatherScore: 0 },
  { id: 8, emoji: '🫖', title: 'Afternoon Tea', description: "Sketch in Mayfair for the Instagram shot. Bea's of Bloomsbury for actual scones. Fortnum & Mason if you want to feel like royalty.", tags: ['rain', 'any'], weatherScore: 0 },
  { id: 9, emoji: '🌸', title: 'Columbia Road Flower Market', description: "Sunday mornings only, 8am–3pm. A Victorian street explodes with flowers and the best coffee shops hiding just off the main strip.", tags: ['sun'], weatherScore: 0 },
  { id: 10, emoji: '🌆', title: 'Sky Garden (Free!)', description: "Book free tickets online weeks ahead for this rooftop garden 35 floors up. Panoramic views of the entire city.", tags: ['sun', 'any'], weatherScore: 0 },
];

interface WeatherData {
  temp: number;
  description: string;
  isRaining: boolean;
  isSunny: boolean;
}

function scoreAndSort(tips: Tip[], weather: WeatherData | null): Tip[] {
  if (!weather) return tips;
  return tips.map(tip => {
    let score = 0;
    if (weather.isRaining && tip.tags.includes('rain')) score += 10;
    if (weather.isSunny && tip.tags.includes('sun')) score += 10;
    if (tip.tags.includes('any')) score += 5;
    return { ...tip, weatherScore: score };
  }).sort((a, b) => b.weatherScore - a.weatherScore);
}

function getWeatherEmoji(d: string): string {
  if (d.includes('rain') || d.includes('drizzle')) return '🌧️';
  if (d.includes('cloud')) return '☁️';
  if (d.includes('sun') || d.includes('clear')) return '☀️';
  return '🌤️';
}

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tips, setTips] = useState<Tip[]>(ALL_TIPS);

  useEffect(() => {
    fetch('/api/weather')
      .then(r => r.json())
      .then((data: WeatherData) => {
        setWeather(data);
        setTips(scoreAndSort(ALL_TIPS, data));
        setLoading(false);
      })
      .catch(() => { setTips(ALL_TIPS); setLoading(false); });
  }, []);

  const bgClass = weather?.isSunny
    ? 'bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100'
    : weather?.isRaining
    ? 'bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200'
    : 'bg-gradient-to-br from-stone-50 via-slate-50 to-zinc-100';

  const accentClass = weather?.isSunny
    ? 'bg-amber-400 text-amber-900'
    : weather?.isRaining
    ? 'bg-blue-400 text-blue-900'
    : 'bg-slate-400 text-slate-900';

  const headerBg = weather?.isSunny
    ? 'from-orange-500 to-amber-400'
    : weather?.isRaining
    ? 'from-slate-600 to-blue-700'
    : 'from-slate-700 to-slate-800';

  const weatherMsg = loading
    ? 'Checking London weather...'
    : !weather ? 'London is waiting for you.'
    : weather.isRaining ? `It's ${weather.description} in London right now (${weather.temp}°C) — indoor and cosy spots moved to the top.`
    : weather.isSunny ? `It's ${weather.description} in London right now (${weather.temp}°C) — outdoor gems are at the top.`
    : `It's ${weather.description} in London right now (${weather.temp}°C).`;

  return (
    <div className={`min-h-screen ${bgClass} transition-all duration-700`}>
      <header className={`bg-gradient-to-r ${headerBg} text-white py-16 px-6 text-center transition-all duration-700`}>
        <div className="max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-widest font-medium mb-2 opacity-80">Your guide to</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">London 🇬🇧</h1>
          <p className="text-xl opacity-90 font-light">Top 10 things you absolutely must do</p>
        </div>
      </header>

      <div className={`${accentClass} px-6 py-4 text-center font-medium transition-all duration-700`}>
        <span className="mr-2 text-xl">{loading ? '⏳' : weather ? getWeatherEmoji(weather.description) : '🌍'}</span>
        {weatherMsg}
      </div>

      <main className="max-w-2xl mx-auto px-6 py-12">
        {weather && (weather.isRaining || weather.isSunny) && (
          <p className="text-center text-sm text-gray-500 mb-8 italic">
            ✨ List reordered based on today's weather — best picks for right now at the top
          </p>
        )}
        <div className="space-y-6">
          {tips.map((tip, index) => (
            <div key={tip.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex gap-4 hover:shadow-md transition-shadow duration-200">
              <div className="text-4xl flex-shrink-0 mt-1">{tip.emoji}</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">#{index + 1}</span>
                  {tip.weatherScore >= 10 && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${accentClass}`}>
                      {weather?.isRaining ? '☔ Great for today' : '☀️ Perfect today'}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">{tip.title}</h2>
                <p className="text-gray-600 leading-relaxed">{tip.description}</p>
              </div>
            </div>
          ))}
        </div>
        <footer className="text-center mt-16 text-gray-400 text-sm">
          <p>Built with ❤️ for London explorers · Weather updates live</p>
        </footer>
      </main>
    </div>
  );
}

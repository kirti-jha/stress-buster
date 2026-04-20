'use client';

import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface MoodData {
  createdAt: string;
  moodType: string;
}

const MOOD_MAP: Record<string, number> = {
  'happy': 5,
  'neutral': 4,
  'anxious': 3,
  'sad': 2,
  'angry': 1
};

const MOOD_LABELS = ['None', 'Angry', 'Sad', 'Anxious', 'Neutral', 'Happy'];

export default function MoodChart({ moods }: { moods: MoodData[] }) {
  const data = moods.map(m => ({
    date: new Date(m.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' }),
    score: MOOD_MAP[m.moodType] || 0,
    mood: m.moodType
  }));

  if (moods.length === 0) {
    return (
      <div className="h-64 flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400">
        <p className="font-medium text-sm">Not enough data to show trend</p>
        <p className="text-xs">Log your mood for a few days to see progress</p>
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#94a3b8' }}
            dy={10}
          />
          <YAxis 
            domain={[1, 5]} 
            ticks={[1, 2, 3, 4, 5]} 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(val) => MOOD_LABELS[val]}
            tick={{ fontSize: 10, fill: '#94a3b8' }}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
            formatter={(value: number) => [MOOD_LABELS[value], 'Feeling']}
          />
          <Area 
            type="monotone" 
            dataKey="score" 
            stroke="#10b981" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorScore)" 
            dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

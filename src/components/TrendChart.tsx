import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { format } from 'date-fns';
import { Subject } from '../types';

interface TrendChartProps {
  subjects: Subject[];
}

export const TrendChart: React.FC<TrendChartProps> = ({ subjects }) => {
  const chartData = useMemo(() => {
    // Get all unique dates
    const allDates = Array.from(
      new Set(subjects.flatMap(s => s.scores.map(sc => sc.date)))
    ).sort() as string[];

    return allDates.map(date => {
      const entry: any = { date: format(new Date(date), 'MMM dd') };
      subjects.forEach(subject => {
        const scoreEntry = subject.scores.find(s => s.date === date);
        if (scoreEntry) {
          entry[subject.name] = scoreEntry.score;
        }
      });
      return entry;
    });
  }, [subjects]);

  const colors = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="h-[400px] w-full bg-card p-6 rounded-2xl border border-border shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Performance Trends</h3>
        <p className="text-xs text-gray-400">Subject-level score progression over the term</p>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            {subjects.map((s, i) => (
              <linearGradient key={s.id} id={`color${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors[i % colors.length]} stopOpacity={0.1}/>
                <stop offset="95%" stopColor={colors[i % colors.length]} stopOpacity={0}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            domain={[0, 100]}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#FFF', 
              borderRadius: '12px', 
              border: '1px solid #E5E7EB',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
          />
          <Legend 
            verticalAlign="top" 
            align="right" 
            iconType="circle"
            wrapperStyle={{ fontSize: '10px', paddingBottom: '20px' }}
          />
          {subjects.map((subject, index) => (
            <Area
              key={subject.id}
              type="monotone"
              dataKey={subject.name}
              stroke={colors[index % colors.length]}
              fillOpacity={1}
              fill={`url(#color${index})`}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

import { useMemo } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface SparklineProps {
  data: number[];
  change: number;
  className?: string;
}

export default function Sparkline({ data, change, className = '' }: SparklineProps) {
  const chartData = useMemo(() => {
    return data.map((value, index) => ({
      index,
      value,
    }));
  }, [data]);

  const color = change >= 0 ? '#10b981' : '#ef4444';

  if (!data || data.length === 0) {
    return <div className={`h-12 ${className}`} />;
  }

  return (
    <div className={`h-12 ${className}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

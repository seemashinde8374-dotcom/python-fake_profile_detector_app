
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';

interface GaugeChartProps {
  score: number;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ score }) => {
  const data = [
    { name: 'Score', value: score },
    { name: 'Remaining', value: 100 - score },
  ];

  const getColor = (value: number) => {
    if (value > 75) return '#EF4444'; // red-500
    if (value > 50) return '#F59E0B'; // amber-500
    return '#10B981'; // emerald-500
  };

  const color = getColor(score);

  return (
    <div className="w-48 h-48 relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius="70%"
            outerRadius="100%"
            paddingAngle={0}
            dataKey="value"
            stroke="none"
          >
            <Cell fill={color} />
            <Cell fill="#4a5568" /> 
            <Label
              value={`${score}%`}
              position="center"
              dy={-15}
              fill="#FFFFFF"
              className="text-4xl font-bold"
            />
            <Label
              value="Confidence"
              position="center"
              dy={15}
              fill="#A0AEC0"
              className="text-sm"
            />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GaugeChart;

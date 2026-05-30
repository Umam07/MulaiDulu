"use client";

import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

const data = [
  { subject: "Toleransi Risiko", A: 20, fullMark: 100 },
  { subject: "Kapasitas Finansial", A: 45, fullMark: 100 },
  { subject: "Pengetahuan Pasar", A: 30, fullMark: 100 },
  { subject: "Jangka Waktu", A: 80, fullMark: 100 },
];

export function DimensionRadar({ data }: { data?: { subject: string, A: number, fullMark: number }[] }) {
  const defaultData = [
    { subject: "Toleransi Risiko", A: 20, fullMark: 100 },
    { subject: "Kapasitas Finansial", A: 45, fullMark: 100 },
    { subject: "Pengetahuan Pasar", A: 30, fullMark: 100 },
    { subject: "Jangka Waktu", A: 80, fullMark: 100 },
  ];

  const chartData = data || defaultData;

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="#475569" strokeDasharray="3 3" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: "#94a3b8", fontSize: 10 }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Investor"
            dataKey="A"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

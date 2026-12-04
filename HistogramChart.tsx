import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

interface HistogramProps {
  title: string; // e.g. "WBC", "RBC", "PLT"
  dataPoints?: number[];
  height?: number;
  width?: number;
}

export const HistogramChart: React.FC<HistogramProps> = ({
  title,
  dataPoints = [0, 15, 60, 120, 150, 90, 40, 10, 0],
  height = 90
}) => {
  const labels = dataPoints.map((_, i) => `${i * 40}`);

  const data = {
    labels,
    datasets: [
      {
        fill: true,
        label: title,
        data: dataPoints,
        borderColor: '#334155',
        borderWidth: 1.5,
        backgroundColor: 'rgba(203, 213, 225, 0.3)',
        tension: 0.4,
        pointRadius: 0
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: title,
        font: { size: 10, weight: 'bold' as const },
        padding: { top: 0, bottom: 2 }
      },
      tooltip: { enabled: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { size: 7 }, maxTicksLimit: 4 }
      },
      y: {
        display: false,
        grid: { display: false }
      }
    }
  };

  return (
    <div className="w-full bg-white border border-slate-300 p-1 rounded text-center">
      <div style={{ height: `${height}px` }}>
        <Line options={options} data={data} />
      </div>
    </div>
  );
};

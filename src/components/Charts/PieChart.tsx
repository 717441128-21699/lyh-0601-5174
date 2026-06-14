import { useMemo } from 'react';
import BaseChart from './BaseChart';

interface PieChartProps {
  data: { name: string; value: number }[];
  title?: string;
  height?: number;
  innerRadius?: number | string;
  outerRadius?: number | string;
  colors?: string[];
}

const defaultColors = [
  '#1e3a5f',
  '#c9a962',
  '#10b981',
  '#f59e0b',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#64748b',
];

export default function PieChart({
  data,
  title,
  height = 280,
  innerRadius = 0,
  outerRadius = '70%',
  colors = defaultColors,
}: PieChartProps) {
  const option = useMemo(() => {
    const total = data.reduce((sum, d) => sum + d.value, 0);

    return {
      title: title
        ? {
            text: title,
            textStyle: {
              fontSize: 14,
              fontWeight: 600,
              color: '#1f2937',
            },
            left: 0,
            top: 0,
          }
        : undefined,
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        textStyle: {
          color: '#374151',
          fontSize: 12,
        },
        formatter: (params: any) => {
          const percent = ((params.value / total) * 100).toFixed(1);
          return `${params.name}<br/>金额: ${params.value.toLocaleString()} 元<br/>占比: ${percent}%`;
        },
      },
      legend: {
        orient: 'vertical',
        right: 10,
        top: 'center',
        textStyle: {
          color: '#6b7280',
          fontSize: 12,
        },
        itemWidth: 10,
        itemHeight: 10,
      },
      color: colors,
      series: [
        {
          type: 'pie',
          radius: innerRadius ? [innerRadius, outerRadius] : outerRadius,
          center: ['35%', '55%'],
          data: data.map((d) => ({ name: d.name, value: d.value })),
          label: {
            show: false,
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.2)',
            },
            scale: true,
            scaleSize: 5,
          },
          itemStyle: {
            borderRadius: 2,
            borderColor: '#fff',
            borderWidth: 2,
          },
        },
      ],
    };
  }, [data, title, innerRadius, outerRadius, colors]);

  return <BaseChart option={option} style={{ height }} />;
}

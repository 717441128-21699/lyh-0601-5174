import { useMemo } from 'react';
import BaseChart from './BaseChart';

interface LineChartProps {
  data: { date: string; value: number; lastYearValue?: number }[];
  title?: string;
  height?: number;
  showLegend?: boolean;
  smooth?: boolean;
  areaStyle?: boolean;
  colors?: string[];
  yAxisLabel?: string;
}

export default function LineChart({
  data,
  title,
  height = 300,
  showLegend = true,
  smooth = true,
  areaStyle = false,
  colors = ['#1e3a5f', '#c9a962'],
  yAxisLabel,
}: LineChartProps) {
  const option = useMemo(() => {
    const hasLastYear = data.some((d) => d.lastYearValue !== undefined);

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
        trigger: 'axis',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        textStyle: {
          color: '#374151',
          fontSize: 12,
        },
      },
      legend: showLegend && hasLastYear
        ? {
            data: ['本年', '去年同期'],
            bottom: 0,
            textStyle: {
              color: '#6b7280',
              fontSize: 12,
            },
          }
        : undefined,
      grid: {
        top: title ? 40 : 20,
        left: 50,
        right: 20,
        bottom: showLegend && hasLastYear ? 40 : 20,
        containLabel: false,
      },
      xAxis: {
        type: 'category',
        data: data.map((d) => d.date),
        axisLine: {
          lineStyle: {
            color: '#e5e7eb',
          },
        },
        axisLabel: {
          color: '#6b7280',
          fontSize: 11,
          interval: Math.floor(data.length / 8),
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: {
        type: 'value',
        name: yAxisLabel,
        nameTextStyle: {
          color: '#6b7280',
          fontSize: 11,
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#6b7280',
          fontSize: 11,
          formatter: (value: number) => {
            if (value >= 10000) {
              return (value / 10000).toFixed(0) + '万';
            }
            return String(value);
          },
        },
        splitLine: {
          lineStyle: {
            color: '#f3f4f6',
            type: 'dashed',
          },
        },
      },
      series: [
        {
          name: '本年',
          type: 'line',
          data: data.map((d) => d.value),
          smooth,
          symbol: 'circle',
          symbolSize: 6,
          showSymbol: false,
          lineStyle: {
            width: 2.5,
            color: colors[0],
          },
          itemStyle: {
            color: colors[0],
          },
          areaStyle: areaStyle
            ? {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    { offset: 0, color: colors[0] + '30' },
                    { offset: 1, color: colors[0] + '05' },
                  ],
                },
              }
            : undefined,
        },
        ...(hasLastYear
          ? [
              {
                name: '去年同期',
                type: 'line',
                data: data.map((d) => d.lastYearValue),
                smooth,
                symbol: 'circle',
                symbolSize: 6,
                showSymbol: false,
                lineStyle: {
                  width: 2,
                  color: colors[1],
                  type: 'dashed',
                },
                itemStyle: {
                  color: colors[1],
                },
              },
            ]
          : []),
      ],
    };
  }, [data, title, showLegend, smooth, areaStyle, colors, yAxisLabel]);

  return <BaseChart option={option} style={{ height }} />;
}

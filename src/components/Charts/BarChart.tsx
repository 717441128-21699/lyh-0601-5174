import { useMemo } from 'react';
import BaseChart from './BaseChart';

interface BarChartProps {
  data: { name: string; value: number; value2?: number }[];
  title?: string;
  height?: number;
  horizontal?: boolean;
  colors?: string[];
  showValues?: boolean;
}

export default function BarChart({
  data,
  title,
  height = 300,
  horizontal = false,
  colors = ['#1e3a5f', '#c9a962'],
  showValues = true,
}: BarChartProps) {
  const option = useMemo(() => {
    const hasTwoSeries = data.some((d) => d.value2 !== undefined);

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
        axisPointer: {
          type: 'shadow',
        },
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        textStyle: {
          color: '#374151',
          fontSize: 12,
        },
      },
      grid: {
        top: title ? 40 : 20,
        left: horizontal ? 80 : 50,
        right: 20,
        bottom: 20,
        containLabel: false,
      },
      xAxis: horizontal
        ? {
            type: 'value',
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
              color: '#6b7280',
              fontSize: 11,
            },
            splitLine: {
              lineStyle: {
                color: '#f3f4f6',
                type: 'dashed',
              },
            },
          }
        : {
            type: 'category',
            data: data.map((d) => d.name),
            axisLine: {
              lineStyle: { color: '#e5e7eb' },
            },
            axisLabel: {
              color: '#6b7280',
              fontSize: 11,
              rotate: data.length > 8 ? 30 : 0,
            },
            axisTick: { show: false },
          },
      yAxis: horizontal
        ? {
            type: 'category',
            data: data.map((d) => d.name),
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
              color: '#374151',
              fontSize: 12,
            },
          }
        : {
            type: 'value',
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
              color: '#6b7280',
              fontSize: 11,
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
          type: 'bar',
          data: data.map((d) => d.value),
          barWidth: hasTwoSeries ? 12 : 18,
          itemStyle: {
            color: colors[0],
            borderRadius: horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0],
          },
          label: showValues
            ? {
                show: true,
                position: horizontal ? 'right' : 'top',
                color: '#374151',
                fontSize: 11,
                formatter: (params: any) => {
                  const val = params.value;
                  if (val >= 10000) return (val / 10000).toFixed(1) + '万';
                  return val;
                },
              }
            : undefined,
        },
        ...(hasTwoSeries
          ? [
              {
                type: 'bar',
                data: data.map((d) => d.value2),
                barWidth: 12,
                itemStyle: {
                  color: colors[1],
                  borderRadius: horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0],
                },
                label: showValues
                  ? {
                      show: true,
                      position: horizontal ? 'right' : 'top',
                      color: '#374151',
                      fontSize: 11,
                    }
                  : undefined,
              },
            ]
          : []),
      ],
    };
  }, [data, title, horizontal, colors, showValues]);

  return <BaseChart option={option} style={{ height }} />;
}

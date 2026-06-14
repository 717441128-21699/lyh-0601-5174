import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface ChartProps {
  option: any;
  className?: string;
  style?: React.CSSProperties;
  onChartReady?: (chart: echarts.ECharts) => void;
}

export default function BaseChart({ option, className, style, onChartReady }: ChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);
    chartInstance.current = chart;
    onChartReady?.(chart);

    const handleResize = () => {
      chart.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, [onChartReady]);

  useEffect(() => {
    if (chartInstance.current && option) {
      chartInstance.current.setOption(option, true);
    }
  }, [option]);

  return (
    <div
      ref={chartRef}
      className={className}
      style={{ width: '100%', height: '100%', minHeight: '200px', ...style }}
    />
  );
}

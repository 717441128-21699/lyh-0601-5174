import { useMemo } from 'react';
import BaseChart from './BaseChart';
import type { EChartsOption } from 'echarts';
import * as echarts from 'echarts';

interface MapDataItem {
  name: string;
  value: number;
  growth?: number;
}

interface ChinaMapProps {
  data: MapDataItem[];
  title?: string;
  height?: number;
  onProvinceClick?: (provinceName: string) => void;
  colorRange?: [string, string];
}

const chinaGeoJSON = {
  type: 'FeatureCollection',
  features: [] as any[],
};

const provincePositions: Record<string, { x: number; y: number; size: number }> = {
  '黑龙江省': { x: 82, y: 12, size: 8 },
  '吉林省': { x: 80, y: 22, size: 6 },
  '辽宁省': { x: 76, y: 28, size: 5 },
  '内蒙古自治区': { x: 55, y: 20, size: 12 },
  '新疆维吾尔自治区': { x: 15, y: 28, size: 14 },
  '甘肃省': { x: 38, y: 38, size: 7 },
  '青海省': { x: 30, y: 45, size: 7 },
  '西藏自治区': { x: 25, y: 60, size: 10 },
  '宁夏回族自治区': { x: 48, y: 42, size: 3 },
  '陕西省': { x: 52, y: 45, size: 5 },
  '山西省': { x: 60, y: 38, size: 4 },
  '河北省': { x: 66, y: 32, size: 4 },
  '北京市': { x: 68, y: 28, size: 2 },
  '天津市': { x: 70, y: 30, size: 1.5 },
  '山东省': { x: 72, y: 40, size: 5 },
  '河南省': { x: 62, y: 48, size: 5 },
  '江苏省': { x: 75, y: 50, size: 4 },
  '安徽省': { x: 70, y: 54, size: 4 },
  '上海市': { x: 80, y: 52, size: 1.5 },
  '浙江省': { x: 78, y: 58, size: 4 },
  '福建省': { x: 76, y: 66, size: 4 },
  '台湾省': { x: 82, y: 70, size: 2 },
  '江西省': { x: 70, y: 62, size: 4 },
  '湖北省': { x: 62, y: 55, size: 4 },
  '湖南省': { x: 63, y: 62, size: 4 },
  '广东省': { x: 66, y: 72, size: 5 },
  '广西壮族自治区': { x: 55, y: 70, size: 5 },
  '海南省': { x: 58, y: 82, size: 2 },
  '香港特别行政区': { x: 68, y: 76, size: 1 },
  '澳门特别行政区': { x: 66, y: 76, size: 0.8 },
  '重庆市': { x: 50, y: 58, size: 3 },
  '四川省': { x: 40, y: 55, size: 7 },
  '贵州省': { x: 50, y: 65, size: 4 },
  '云南省': { x: 40, y: 70, size: 5 },
};

export default function ChinaMap({
  data,
  title,
  height = 400,
  onProvinceClick,
  colorRange = ['#e8edf4', '#1e3a5f'],
}: ChinaMapProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  const getColor = (value: number) => {
    const ratio = Math.min(value / maxValue, 1);
    const startColor = colorRange[0];
    const endColor = colorRange[1];
    const startRgb = hexToRgb(startColor);
    const endRgb = hexToRgb(endColor);
    const r = Math.round(startRgb.r + (endRgb.r - startRgb.r) * ratio);
    const g = Math.round(startRgb.g + (endRgb.g - startRgb.g) * ratio);
    const b = Math.round(startRgb.b + (endRgb.b - startRgb.b) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const getDataValue = (name: string) => {
    const item = data.find((d) => d.name === name);
    return item?.value || 0;
  };

  const getDataGrowth = (name: string) => {
    const item = data.find((d) => d.name === name);
    return item?.growth;
  };

  return (
    <div className="relative w-full" style={{ height }}>
      {title && (
        <div className="text-base font-semibold text-gray-800 mb-3">{title}</div>
      )}
      <div className="relative w-full h-full bg-gradient-to-b from-blue-50/50 to-white rounded-lg border border-gray-100 overflow-hidden">
        <svg viewBox="0 0 100 90" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {Object.entries(provincePositions).map(([name, pos]) => {
            const value = getDataValue(name);
            const color = getColor(value);
            const growth = getDataGrowth(name);
            const size = pos.size * 1.2;

            return (
              <g
                key={name}
                className="cursor-pointer transition-transform hover:scale-110 origin-center"
                onClick={() => onProvinceClick?.(name)}
              >
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={size}
                  fill={color}
                  stroke="#fff"
                  strokeWidth="0.5"
                  opacity={value > 0 ? 0.9 : 0.3}
                  className="transition-all duration-300"
                />
                <text
                  x={pos.x}
                  y={pos.y + 0.5}
                  textAnchor="middle"
                  fontSize="2.8"
                  fill={value > maxValue * 0.4 ? '#fff' : '#374151'}
                  fontWeight="500"
                >
                  {name.replace(/省|市|自治区|壮族|回族|维吾尔/g, '').slice(0, 3)}
                </text>
                {growth !== undefined && (
                  <text
                    x={pos.x}
                    y={pos.y + size + 4}
                    textAnchor="middle"
                    fontSize="2.2"
                    fill={growth >= 0 ? '#10b981' : '#ef4444'}
                  >
                    {growth >= 0 ? '+' : ''}{growth}%
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <span className="text-xs text-gray-500">低</span>
          <div
            className="w-24 h-3 rounded"
            style={{
              background: `linear-gradient(to right, ${colorRange[0]}, ${colorRange[1]})`,
            }}
          />
          <span className="text-xs text-gray-500">高</span>
        </div>
      </div>
    </div>
  );
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 };
}

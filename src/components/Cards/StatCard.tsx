import { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { classNames } from '@/utils/format';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  trendLabel?: string;
  icon?: ReactNode;
  gradient?: 'primary' | 'gold' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
  onClick?: () => void;
}

const gradientMap = {
  primary: 'from-primary-700 to-primary-500',
  gold: 'from-gold-600 to-gold-400',
  success: 'from-success-600 to-success-500',
  warning: 'from-warning-600 to-warning-500',
  danger: 'from-danger-600 to-danger-500',
  info: 'from-info-600 to-info-500',
};

export default function StatCard({
  title,
  value,
  unit,
  trend,
  trendLabel,
  icon,
  gradient = 'primary',
  className,
  onClick,
}: StatCardProps) {
  const isPositive = trend !== undefined && trend > 0;
  const isNegative = trend !== undefined && trend < 0;
  const isZero = trend !== undefined && trend === 0;

  return (
    <div
      className={classNames(
        'card p-5 relative overflow-hidden transition-all duration-300 hover:shadow-card-lg',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      <div
        className={classNames(
          'absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -translate-y-8 translate-x-8 bg-gradient-to-br',
          gradientMap[gradient]
        )}
      />

      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500 font-medium">{title}</span>
          {icon && (
            <div
              className={classNames(
                'w-10 h-10 rounded-lg flex items-center justify-center text-white bg-gradient-to-br',
                gradientMap[gradient]
              )}
            >
              {icon}
            </div>
          )}
        </div>

        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-2xl font-bold font-numeric text-gray-800">{value}</span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>

        {trend !== undefined && (
          <div className="flex items-center gap-1.5">
            <span
              className={classNames(
                'inline-flex items-center gap-0.5 text-sm font-medium',
                isPositive && 'text-success-600',
                isNegative && 'text-danger-600',
                isZero && 'text-gray-500'
              )}
            >
              {isPositive && <TrendingUp size={14} />}
              {isNegative && <TrendingDown size={14} />}
              {isZero && <Minus size={14} />}
              {isPositive ? '+' : ''}
              {trend}%
            </span>
            <span className="text-xs text-gray-400">{trendLabel || '同比'}</span>
          </div>
        )}
      </div>
    </div>
  );
}

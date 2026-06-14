import { WarningType, WarningLevel, WarningStatus } from '@/types';
import { WarningTypeMap, WarningLevelMap, WarningStatusMap } from '@/types';
import { AlertTriangle, Clock, CheckCircle, XCircle, ChevronRight } from 'lucide-react';
import { classNames, formatDate } from '@/utils/format';

interface WarningCardProps {
  id: string;
  type: WarningType;
  level: WarningLevel;
  title: string;
  description: string;
  provinceName: string;
  status: WarningStatus;
  createdAt: string;
  triggerValue: number;
  threshold: number;
  onClick?: () => void;
}

const levelColors: Record<WarningLevel, string> = {
  1: 'danger',
  2: 'warning',
  3: 'info',
};

const statusIcons = {
  pending: Clock,
  processing: AlertTriangle,
  resolved: CheckCircle,
  ignored: XCircle,
};

export default function WarningCard({
  type,
  level,
  title,
  description,
  provinceName,
  status,
  createdAt,
  triggerValue,
  threshold,
  onClick,
}: WarningCardProps) {
  const levelColor = levelColors[level];
  const StatusIcon = statusIcons[status];

  return (
    <div
      className={classNames(
        'card p-4 border-l-4 transition-all duration-300 hover:shadow-card-lg cursor-pointer',
        level === 1 && 'border-l-danger-500',
        level === 2 && 'border-l-warning-500',
        level === 3 && 'border-l-info-500'
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span
            className={classNames(
              'badge',
              levelColor === 'danger' && 'badge-danger',
              levelColor === 'warning' && 'badge-warning',
              levelColor === 'info' && 'badge-info'
            )}
          >
            {WarningLevelMap[level]}
          </span>
          <span className="badge badge-primary">{WarningTypeMap[type]}</span>
        </div>
        <ChevronRight size={16} className="text-gray-400" />
      </div>

      <h4 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-1">{title}</h4>
      <p className="text-xs text-gray-500 mb-3 line-clamp-2">{description}</p>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <span className="text-gray-500">{provinceName}</span>
          <span className="text-gray-400">触发值: {triggerValue}%</span>
          <span className="text-gray-400">阈值: {threshold}%</span>
        </div>
        <div className="flex items-center gap-1">
          <StatusIcon
            size={12}
            className={classNames(
              status === 'pending' && 'text-warning-500',
              status === 'processing' && 'text-info-500',
              status === 'resolved' && 'text-success-500',
              status === 'ignored' && 'text-gray-400'
            )}
          />
          <span
            className={classNames(
              status === 'pending' && 'text-warning-600',
              status === 'processing' && 'text-info-600',
              status === 'resolved' && 'text-success-600',
              status === 'ignored' && 'text-gray-500'
            )}
          >
            {WarningStatusMap[status]}
          </span>
        </div>
      </div>
    </div>
  );
}

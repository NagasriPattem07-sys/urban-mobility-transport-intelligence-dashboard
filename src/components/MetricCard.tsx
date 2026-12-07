import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  id?: string;
  title: string;
  value: string | number;
  subtitle?: string;
  unit?: string;
  icon?: LucideIcon;
  variant?: 'blue' | 'purple' | 'emerald' | 'amber' | 'slate';
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  onClick?: () => void;
  isActive?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  id,
  title,
  value,
  subtitle,
  unit,
  icon: Icon,
  variant = 'blue',
  trend,
  onClick,
  isActive,
}) => {
  const variantStyles = {
    blue: {
      bg: 'bg-blue-600/90 dark:bg-blue-600/85 hover:bg-blue-600',
      border: 'border-blue-400/50 shadow-blue-500/20',
      text: 'text-white',
      titleText: 'text-blue-100 font-medium',
      subText: 'text-blue-200',
      activeRing: 'ring-2 ring-white shadow-lg',
      accentBg: 'bg-blue-500/40',
    },
    purple: {
      bg: 'bg-purple-600/90 dark:bg-purple-600/85 hover:bg-purple-600',
      border: 'border-purple-400/50 shadow-purple-500/20',
      text: 'text-white',
      titleText: 'text-purple-100 font-medium',
      subText: 'text-purple-200',
      activeRing: 'ring-2 ring-white shadow-lg',
      accentBg: 'bg-purple-500/40',
    },
    emerald: {
      bg: 'bg-emerald-600/90 dark:bg-emerald-600/85 hover:bg-emerald-600',
      border: 'border-emerald-400/50 shadow-emerald-500/20',
      text: 'text-white',
      titleText: 'text-emerald-100 font-medium',
      subText: 'text-emerald-200',
      activeRing: 'ring-2 ring-white shadow-lg',
      accentBg: 'bg-emerald-500/40',
    },
    amber: {
      bg: 'bg-amber-600/90 dark:bg-amber-600/85 hover:bg-amber-600',
      border: 'border-amber-400/50 shadow-amber-500/20',
      text: 'text-white',
      titleText: 'text-amber-100 font-medium',
      subText: 'text-amber-200',
      activeRing: 'ring-2 ring-white shadow-lg',
      accentBg: 'bg-amber-500/40',
    },
    slate: {
      bg: 'bg-slate-800/90 dark:bg-slate-800/85 hover:bg-slate-800',
      border: 'border-slate-600/50 shadow-slate-900/40',
      text: 'text-white',
      titleText: 'text-slate-300 font-medium',
      subText: 'text-slate-400',
      activeRing: 'ring-2 ring-cyan-400 shadow-lg',
      accentBg: 'bg-slate-700/50',
    },
  }[variant];

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl border p-4 shadow-sm transition-all duration-200 ${variantStyles.bg} ${variantStyles.border} ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md active:translate-y-0' : ''
      } ${isActive ? variantStyles.activeRing : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className={`text-3xl font-extrabold tracking-tight ${variantStyles.text}`}>
            {value}
            {unit && <span className="ml-1 text-lg font-semibold opacity-90">{unit}</span>}
          </div>
          <div className={`text-xs uppercase tracking-wider ${variantStyles.titleText}`}>
            {title}
          </div>
        </div>
        {Icon && (
          <div className={`rounded-lg p-2.5 ${variantStyles.accentBg}`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="mt-2.5 flex items-center justify-between border-t border-white/15 pt-2 text-xs">
          {subtitle && <span className={variantStyles.subText}>{subtitle}</span>}
          {trend && (
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                trend.isPositive ? 'text-emerald-200' : 'text-amber-200'
              }`}
            >
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

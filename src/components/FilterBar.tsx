import React, { useState, useEffect } from 'react';
import { FilterState, TimePeriod, WeatherType, TrafficLevel, TripStatus } from '../types';
import {
  Filter,
  RotateCcw,
  Sun,
  Cloud,
  CloudFog,
  CloudRain,
  Clock,
  Play,
  Pause,
  Zap,
  CheckCircle,
  XCircle,
  Layers,
  ChevronDown
} from 'lucide-react';

interface FilterBarProps {
  filter: FilterState;
  onUpdateFilter: (filter: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalFilteredCount?: number;
  totalAvailableCount?: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filter,
  onUpdateFilter,
  onResetFilters,
  totalFilteredCount,
  totalAvailableCount,
}) => {
  const [isPlayingHour, setIsPlayingHour] = useState(false);

  // 24-hour playback scrubber simulation
  useEffect(() => {
    let interval: any = null;
    if (isPlayingHour) {
      interval = setInterval(() => {
        onUpdateFilter({
          selectedHour: filter.selectedHour === null ? 0 : (filter.selectedHour + 1) % 24,
        });
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isPlayingHour, filter.selectedHour, onUpdateFilter]);

  const hasActiveFilters =
    filter.timePeriod !== 'All' ||
    filter.weather !== 'All' ||
    filter.trafficLevel !== 'All' ||
    filter.tripStatus !== 'All' ||
    filter.routeCategory !== 'All' ||
    filter.passholderType !== 'All' ||
    filter.peakHourOnly !== null ||
    filter.selectedHour !== null ||
    filter.searchQuery.trim().length > 0;

  return (
    <div id="unified-filter-bar" className="rounded-xl border border-slate-700/60 bg-slate-900/95 p-3.5 shadow-md backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left Filter Groups */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg bg-slate-800/90 px-2.5 py-1 text-xs font-semibold text-slate-300 border border-slate-700">
            <Filter className="h-3.5 w-3.5 text-cyan-400" />
            <span>Filters:</span>
          </div>

          {/* Time Period Selector */}
          <div className="flex items-center rounded-lg bg-slate-800/80 p-0.5 border border-slate-700">
            {(['All', 'Night', 'Morning', 'Afternoon', 'Evening'] as const).map((period) => (
              <button
                key={`period-${period}`}
                onClick={() => onUpdateFilter({ timePeriod: period })}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                  filter.timePeriod === period
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {period}
              </button>
            ))}
          </div>

          {/* Weather Filter */}
          <div className="flex items-center rounded-lg bg-slate-800/80 p-0.5 border border-slate-700">
            <button
              onClick={() => onUpdateFilter({ weather: 'All' })}
              className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                filter.weather === 'All' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Weather
            </button>
            <button
              onClick={() => onUpdateFilter({ weather: 'Clear' })}
              title="Clear"
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
                filter.weather === 'Clear' ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sun className="h-3 w-3 text-amber-400" />
              <span>Clear</span>
            </button>
            <button
              onClick={() => onUpdateFilter({ weather: 'Cloudy' })}
              title="Cloudy"
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
                filter.weather === 'Cloudy' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cloud className="h-3 w-3 text-sky-300" />
              <span>Cloudy</span>
            </button>
            <button
              onClick={() => onUpdateFilter({ weather: 'Fog' })}
              title="Fog"
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
                filter.weather === 'Fog' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CloudFog className="h-3 w-3 text-orange-300" />
              <span>Fog</span>
            </button>
            <button
              onClick={() => onUpdateFilter({ weather: 'Rain' })}
              title="Rain"
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
                filter.weather === 'Rain' ? 'bg-purple-700 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CloudRain className="h-3 w-3 text-cyan-300" />
              <span>Rain</span>
            </button>
          </div>

          {/* Traffic Density Filter */}
          <div className="flex items-center rounded-lg bg-slate-800/80 p-0.5 border border-slate-700">
            <span className="px-2 text-[11px] text-slate-400 font-medium">Traffic:</span>
            {(['All', 'Low', 'Medium', 'High'] as const).map((lvl) => (
              <button
                key={`traffic-${lvl}`}
                onClick={() => onUpdateFilter({ trafficLevel: lvl })}
                className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                  filter.trafficLevel === lvl
                    ? lvl === 'High'
                      ? 'bg-rose-600 text-white'
                      : lvl === 'Medium'
                      ? 'bg-amber-600 text-white'
                      : lvl === 'Low'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Peak Hour Switch */}
          <button
            onClick={() =>
              onUpdateFilter({
                peakHourOnly:
                  filter.peakHourOnly === null ? true : filter.peakHourOnly === true ? false : null,
              })
            }
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium border transition ${
              filter.peakHourOnly === true
                ? 'bg-amber-500/20 text-amber-200 border-amber-500/50'
                : filter.peakHourOnly === false
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/50'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
          >
            <Zap className="h-3 w-3" />
            <span>
              {filter.peakHourOnly === true
                ? 'Peak Hours Only'
                : filter.peakHourOnly === false
                ? 'Off-Peak Only'
                : 'All Hours'}
            </span>
          </button>
        </div>

        {/* Right Reset & Hour Scrubber */}
        <div className="flex items-center gap-2">
          {/* Time Scrubber */}
          <div className="flex items-center gap-2 rounded-lg bg-slate-800/90 px-2.5 py-1 text-xs border border-slate-700">
            <button
              onClick={() => setIsPlayingHour(!isPlayingHour)}
              className="text-cyan-400 hover:text-cyan-300"
              title={isPlayingHour ? 'Pause timeline' : 'Simulate 24-hour cycle'}
            >
              {isPlayingHour ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <span className="text-slate-400">Hour:</span>
            <input
              type="range"
              min="0"
              max="23"
              value={filter.selectedHour !== null ? filter.selectedHour : 12}
              onChange={(e) => onUpdateFilter({ selectedHour: parseInt(e.target.value) })}
              className="h-1.5 w-20 cursor-pointer accent-cyan-400"
            />
            <span className="font-mono font-bold text-cyan-300">
              {filter.selectedHour !== null ? `${String(filter.selectedHour).padStart(2, '0')}:00` : 'All 24h'}
            </span>
            {filter.selectedHour !== null && (
              <button
                onClick={() => onUpdateFilter({ selectedHour: null })}
                className="text-[10px] text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {hasActiveFilters && (
            <button
              id="reset-all-filters-btn"
              onClick={onResetFilters}
              className="flex items-center gap-1 rounded-lg bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-300 border border-rose-500/40 transition hover:bg-rose-500/30"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { CyclingDashboard } from './CyclingDashboard';
import { RideHailingDashboard } from './RideHailingDashboard';
import { MetricCard } from './MetricCard';
import { FilterState, RideTripRecord } from '../types';
import { INITIAL_HOURLY_DEMAND } from '../data/mockData';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import {
  LayoutDashboard,
  Layers,
  Bike,
  Car,
  Zap,
  TrendingUp,
  Leaf,
  ShieldCheck,
  SplitSquareVertical,
  Maximize2
} from 'lucide-react';

interface UnifiedDashboardProps {
  trips: RideTripRecord[];
  filter: FilterState;
  onUpdateFilter: (filter: Partial<FilterState>) => void;
  onOpenInsertModal?: () => void;
  onOpenDataTab?: () => void;
  onOpenQueriesTab?: () => void;
}

export const UnifiedDashboard: React.FC<UnifiedDashboardProps> = ({
  trips,
  filter,
  onUpdateFilter,
  onOpenInsertModal,
  onOpenDataTab,
  onOpenQueriesTab,
}) => {
  const [layoutMode, setLayoutMode] = useState<'stacked' | 'split'>('stacked');

  // Combined analytics
  const totalCombinedTrips = (55000 + trips.length).toLocaleString();
  const greenCommutePercent = '90.9%'; // 50K one way bike + 6k round trip vs car
  const totalFleetActive = 761 + 42; // 761 bikes + active cars

  // Combined hourly modal comparison
  const combinedHourlyData = INITIAL_HOURLY_DEMAND.map((d) => ({
    hour: `${d.hour}:00`,
    hourNum: d.hour,
    'Bike Trips (Scaled)': Math.round(d.bikeTrips / 10), // Scaled for comparison
    'Raw Bike Trips': d.bikeTrips,
    'Ride Hailing Trips': d.rideTrips,
  }));

  return (
    <div id="unified-master-dashboard" className="space-y-6">
      {/* Executive Macro KPI Ribbon */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <MetricCard
          id="kpi-macro-total-trips"
          title="Multimodal Journeys"
          value="55.5K"
          unit="Trips"
          icon={Layers}
          variant="slate"
          subtitle="Cycling + Ride Hailing"
          trend={{ value: '18.4% growth', isPositive: true }}
        />
        <MetricCard
          id="kpi-macro-green"
          title="Micromobility Share"
          value="90.9%"
          unit=""
          icon={Leaf}
          variant="emerald"
          subtitle="Zero-emission bike trips"
          trend={{ value: '+4.2% eco shift', isPositive: true }}
        />
        <MetricCard
          id="kpi-macro-fleet"
          title="Active Fleet"
          value="803"
          unit="Units"
          icon={Zap}
          variant="blue"
          subtitle="761 Bikes + 42 Cabs"
          trend={{ value: '98% operational', isPositive: true }}
        />
        <MetricCard
          id="kpi-macro-fulfillment"
          title="Ride Fulfillment"
          value="94.6%"
          unit=""
          icon={ShieldCheck}
          variant="purple"
          subtitle="473 / 500 completed"
          trend={{ value: '5.4% drop rate', isPositive: false }}
        />
        <MetricCard
          id="kpi-macro-avg-time"
          title="Multimodal Avg Time"
          value="24.2"
          unit="min"
          icon={TrendingUp}
          variant="amber"
          subtitle="Door-to-door transit"
        />
      </div>

      {/* Multimodal Hourly Comparison Chart */}
      <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-100 font-heading">
              Multimodal Hourly Commute Dynamics (Bikeshare vs Ride Hailing)
            </h3>
            <p className="text-xs text-slate-400">
              Synchronized 24-hour demand curves showing morning transit and evening rush hour correlations
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1.5 font-medium text-cyan-400">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />
              Bikeshare Demand (x10)
            </span>
            <span className="flex items-center gap-1.5 font-medium text-purple-400">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
              Ride Hailing Demand
            </span>
          </div>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={combinedHourlyData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="bikeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="rideGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="hour" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} interval={3} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#3b82f6',
                  borderRadius: '8px',
                  color: '#f8fafc',
                  fontSize: '12px',
                }}
                formatter={(value: any, name: any, item: any) => {
                  if (name === 'Bike Trips (Scaled)') {
                    return [`${item.payload['Raw Bike Trips']} trips`, '🚲 Bikeshare'];
                  }
                  return [`${value} trips`, '🚗 Ride Hailing'];
                }}
              />
              <Area
                type="monotone"
                dataKey="Bike Trips (Scaled)"
                stroke="#06b6d4"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#bikeGrad)"
              />
              <Area
                type="monotone"
                dataKey="Ride Hailing Trips"
                stroke="#a855f7"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#rideGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Combined Single-Page Sections: Cycling & Micromobility + Ride Hailing Intelligence */}
      <div className="space-y-8">
        {/* Section 1: Cycling & Micromobility */}
        <div className="border-t border-slate-800 pt-2">
          <CyclingDashboard filter={filter} onUpdateFilter={onUpdateFilter} />
        </div>

        {/* Section 2: Ride Hailing Intelligence */}
        <div className="border-t border-slate-800 pt-4">
          <RideHailingDashboard
            trips={trips}
            filter={filter}
            onUpdateFilter={onUpdateFilter}
            onOpenInsertModal={onOpenInsertModal}
            onOpenDataTab={onOpenDataTab}
            onOpenQueriesTab={onOpenQueriesTab}
          />
        </div>
      </div>
    </div>
  );
};

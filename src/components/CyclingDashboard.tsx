import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  LabelList
} from 'recharts';
import { MetricCard } from './MetricCard';
import { BIKE_STATIONS, INITIAL_HOURLY_DEMAND } from '../data/mockData';
import { FilterState, TimePeriod, PassholderType, TripRouteCategory } from '../types';
import { Bike, Clock, ArrowRightLeft, RotateCcw, Activity, TrendingUp, Compass, Award } from 'lucide-react';

interface CyclingDashboardProps {
  filter: FilterState;
  onUpdateFilter: (filter: Partial<FilterState>) => void;
}

export const CyclingDashboard: React.FC<CyclingDashboardProps> = ({
  filter,
  onUpdateFilter,
}) => {
  const [selectedStationId, setSelectedStationId] = useState<number | null>(null);

  // Dynamic calculations based on filter
  const isNight = filter.timePeriod === 'Night';
  const isMorning = filter.timePeriod === 'Morning';
  const isAfternoon = filter.timePeriod === 'Afternoon';
  const isEvening = filter.timePeriod === 'Evening';

  // Base metrics from screenshot
  let totalTrips = 55000;
  let avgDuration = 23.95;
  let oneWayTrips = 50000;
  let roundTrips = 6000;
  let activeBikes = 761;

  if (filter.timePeriod !== 'All') {
    const multipliers: Record<TimePeriod, number> = {
      Night: 0.69,
      Afternoon: 0.13,
      Evening: 0.12,
      Morning: 0.09,
    };
    const mult = multipliers[filter.timePeriod];
    totalTrips = Math.round(totalTrips * mult);
    oneWayTrips = Math.round(oneWayTrips * mult);
    roundTrips = Math.round(roundTrips * mult);
    activeBikes = Math.round(activeBikes * (0.4 + mult * 0.6));
    if (filter.timePeriod === 'Morning') avgDuration = 18.4;
    if (filter.timePeriod === 'Afternoon') avgDuration = 26.2;
    if (filter.timePeriod === 'Evening') avgDuration = 24.8;
    if (filter.timePeriod === 'Night') avgDuration = 25.1;
  }

  if (filter.routeCategory === 'One Way') {
    totalTrips = oneWayTrips;
    roundTrips = 0;
  } else if (filter.routeCategory === 'Round Trip') {
    totalTrips = roundTrips;
    oneWayTrips = 0;
    avgDuration = 38.5;
  }

  if (filter.selectedHour !== null) {
    const hourData = INITIAL_HOURLY_DEMAND.find((d) => d.hour === filter.selectedHour);
    if (hourData) {
      totalTrips = hourData.bikeTrips;
      oneWayTrips = Math.round(totalTrips * 0.9);
      roundTrips = Math.round(totalTrips * 0.1);
    }
  }

  // Format numbers to K notation like in the screenshot
  const formatK = (val: number) => {
    if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
    return val.toString();
  };

  // Bike Demand by Hour data
  const hourlyData = INITIAL_HOURLY_DEMAND.map((d) => ({
    hour: d.hour,
    displayHour: `${d.hour}`,
    label: `${d.hour}:00`,
    trips: d.bikeTrips,
    isSelected: filter.selectedHour === d.hour,
  }));

  // Demand by Period data (Night 38k, Afternoon 7.2k, Evening 6.8k, Morning 4.8k)
  const periodDemandData = [
    { period: 'Night', trips: 38000, label: '38K', active: filter.timePeriod === 'Night' },
    { period: 'Afternoon', trips: 7200, label: '7.2K', active: filter.timePeriod === 'Afternoon' },
    { period: 'Evening', trips: 6800, label: '6.8K', active: filter.timePeriod === 'Evening' },
    { period: 'Morning', trips: 4800, label: '4.8K', active: filter.timePeriod === 'Morning' },
  ];

  // Route category donut data
  const routeDonutData = [
    { name: 'One Way', value: 50000, percentage: '89.88%', color: '#0080FF' },
    { name: 'Round Trip', value: 6000, percentage: '10.12%', color: '#0D3B85' },
  ];

  // Passholder type horizontal bar data
  const riderTypeData = [
    { type: 'Monthly Pass', trips: 33500, label: '33.5K', percentage: '60.9%' },
    { type: 'Walk-up', trips: 18200, label: '18.2K', percentage: '33.1%' },
    { type: 'Flex Pass', trips: 4500, label: '4.5K', percentage: '8.2%' },
  ];

  // Pickup Stations Area Chart
  const stationDistributionData = [
    { stationId: 3000, trips: 1800, name: 'Central #3000' },
    { stationId: 3005, trips: 2250, name: 'Downtown Central #3005' },
    { stationId: 3006, trips: 2180, name: 'Metro Terminal #3006' },
    { stationId: 3014, trips: 1980, name: 'Tech Park #3014' },
    { stationId: 3022, trips: 1750, name: 'Riverfront #3022' },
    { stationId: 3048, trips: 1520, name: 'University Gate #3048' },
    { stationId: 3064, trips: 1320, name: 'Civic Centre #3064' },
    { stationId: 3080, trips: 1120, name: 'Medical District #3080' },
    { stationId: 3105, trips: 940, name: 'Financial Towers #3105' },
    { stationId: 3200, trips: 620, name: 'Artisan Square #3200' },
    { stationId: 3400, trips: 410, name: 'Sunset Ridge #3400' },
    { stationId: 3700, trips: 230, name: 'Eastside Village #3700' },
    { stationId: 4100, trips: 80, name: 'Outer Botanical #4100' },
  ];

  return (
    <div id="cycling-micromobility-dashboard" className="space-y-4">
      {/* Header Banner - Matches Image 1 Blue Banner */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 p-4 shadow-lg text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/20 p-2.5 backdrop-blur-md">
              <Bike className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black tracking-tight font-heading">
                Cycling & Micromobility
              </h2>
              <p className="text-xs text-blue-100 font-medium">
                Live Bikeshare Telemetry & Commute Transit Analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full bg-white/20 px-3 py-1 font-semibold backdrop-blur-md">
              761 Active Docks & Bikes
            </span>
            <span className="rounded-full bg-emerald-400/20 px-3 py-1 font-semibold text-emerald-100 border border-emerald-300/30">
              Live Feed Connected
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left KPI Column + Right Charts Area */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left 5 KPI Cards (Matching Image 1 blue cards exactly) */}
        <div className="space-y-3 lg:col-span-3">
          <MetricCard
            id="metric-bike-total"
            title="Total Bike Trips"
            value={formatK(totalTrips)}
            unit=""
            icon={Bike}
            variant="blue"
            subtitle="Current cycle period"
            trend={{ value: '14.2% vs last mo', isPositive: true }}
            onClick={() => onUpdateFilter({ timePeriod: 'All', routeCategory: 'All', selectedHour: null })}
            isActive={filter.routeCategory === 'All' && filter.timePeriod === 'All'}
          />

          <MetricCard
            id="metric-bike-duration"
            title="Avg Trip Duration"
            value={avgDuration}
            unit="min"
            icon={Clock}
            variant="blue"
            subtitle="Median ride time"
            trend={{ value: '1.2 min efficiency', isPositive: true }}
          />

          <MetricCard
            id="metric-bike-oneway"
            title="One Way Trips"
            value={formatK(oneWayTrips)}
            unit=""
            icon={ArrowRightLeft}
            variant="blue"
            subtitle="89.88% commuter routes"
            onClick={() =>
              onUpdateFilter({
                routeCategory: filter.routeCategory === 'One Way' ? 'All' : 'One Way',
              })
            }
            isActive={filter.routeCategory === 'One Way'}
          />

          <MetricCard
            id="metric-bike-roundtrip"
            title="Round Trips"
            value={formatK(roundTrips)}
            unit=""
            icon={RotateCcw}
            variant="blue"
            subtitle="10.12% leisure & loops"
            onClick={() =>
              onUpdateFilter({
                routeCategory: filter.routeCategory === 'Round Trip' ? 'All' : 'Round Trip',
              })
            }
            isActive={filter.routeCategory === 'Round Trip'}
          />

          <MetricCard
            id="metric-bike-active"
            title="Active Bikes"
            value={activeBikes}
            unit=""
            icon={Activity}
            variant="blue"
            subtitle="In service across 45 hubs"
            trend={{ value: '98.4% uptime', isPositive: true }}
          />
        </div>

        {/* Right Charts Matrix (Exact Recreation of Image 1 Layout) */}
        <div className="space-y-4 lg:col-span-9">
          {/* Chart 1: Bike Demand by Hour (Line Chart across 24 Hours) */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Bike Demand by Hour
                </h3>
                <p className="text-xs text-slate-400">
                  Total bike trips distribution across 24-hour cycle (Click any point to filter)
                </p>
              </div>
              {filter.selectedHour !== null && (
                <button
                  id="reset-hour-filter-btn"
                  onClick={() => onUpdateFilter({ selectedHour: null })}
                  className="rounded bg-blue-600/30 px-2 py-1 text-xs font-semibold text-blue-300 hover:bg-blue-600/50"
                >
                  Filtered: {filter.selectedHour}:00 (Reset)
                </button>
              )}
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={hourlyData}
                  margin={{ top: 10, right: 20, left: -10, bottom: 5 }}
                  onClick={(e: any) => {
                    if (e && e.activePayload && e.activePayload[0]) {
                      const clickedHour = e.activePayload[0].payload.hour;
                      onUpdateFilter({
                        selectedHour: filter.selectedHour === clickedHour ? null : clickedHour,
                      });
                    }
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis
                    dataKey="displayHour"
                    stroke="#94a3b8"
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                    interval={4}
                    name="Start Hour"
                  />
                  <YAxis
                    stroke="#94a3b8"
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                    domain={[0, 1800]}
                    tickCount={5}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#3b82f6',
                      borderRadius: '8px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                    formatter={(val: number) => [`${val.toLocaleString()} trips`, 'Demand']}
                    labelFormatter={(label) => `Hour ${label}:00`}
                  />
                  <Line
                    type="monotone"
                    dataKey="trips"
                    stroke="#0080FF"
                    strokeWidth={2.5}
                    dot={{ fill: '#0080FF', r: 3 }}
                    activeDot={{ r: 6, fill: '#38bdf8', stroke: '#ffffff', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-1 text-center text-[11px] text-slate-400 font-medium">
              Start Hour (0 - 23)
            </div>
          </div>

          {/* Row 2: Bike Demand — Morning vs Evening & Total Trips by trip_route_category */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Chart 2: Bike Demand — Morning vs Evening (Bar Chart) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Bike Demand — Morning vs Evening
                </h3>
                <span className="text-[11px] text-slate-400">By Demand Period</span>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={periodDemandData}
                    margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
                    onClick={(e: any) => {
                      if (e && e.activePayload && e.activePayload[0]) {
                        const clickedPeriod = e.activePayload[0].payload.period as TimePeriod;
                        onUpdateFilter({
                          timePeriod: filter.timePeriod === clickedPeriod ? 'All' : clickedPeriod,
                        });
                      }
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis
                      dataKey="period"
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      tickFormatter={(v) => `${v / 1000}K`}
                      domain={[0, 40000]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#0080FF',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '12px',
                      }}
                      formatter={(val: number) => [`${val.toLocaleString()} trips`, 'Demand']}
                    />
                    <Bar dataKey="trips" radius={[4, 4, 0, 0]}>
                      {periodDemandData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            filter.timePeriod === entry.period
                              ? '#38bdf8'
                              : '#0080FF'
                          }
                          className="cursor-pointer transition-colors hover:fill-cyan-400"
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center text-[11px] text-slate-400">Bike Demand Period</div>
            </div>

            {/* Chart 3: Total Bike Trips by trip_route_category (Donut Chart) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Total Bike Trips by trip_route_category
                </h3>
                <span className="text-[11px] text-slate-400">Route Split</span>
              </div>

              <div className="flex h-52 items-center justify-center">
                <div className="relative h-full w-3/5">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={routeDonutData}
                        cx="50%"
                        cy="50%"
                        innerRadius={48}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                        onClick={(entry) =>
                          onUpdateFilter({
                            routeCategory:
                              filter.routeCategory === entry.name ? 'All' : (entry.name as TripRouteCategory),
                          })
                        }
                      >
                        {routeDonutData.map((entry, index) => (
                          <Cell
                            key={`donut-${index}`}
                            fill={entry.color}
                            stroke="#0f172a"
                            strokeWidth={2}
                            className="cursor-pointer hover:opacity-80"
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#3b82f6',
                          borderRadius: '8px',
                          color: '#f8fafc',
                          fontSize: '12px',
                        }}
                        formatter={(val: number, name: string) => [
                          `${val.toLocaleString()} (${name === 'One Way' ? '89.88%' : '10.12%'})`,
                          name,
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center percentage label */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs font-bold text-white">55K</span>
                    <span className="text-[9px] text-blue-200">Total</span>
                  </div>
                </div>

                {/* Donut Legend matching screenshot */}
                <div className="space-y-3 pr-2 text-xs">
                  <div className="text-[11px] font-semibold text-slate-400">trip_route_category</div>
                  <div
                    onClick={() =>
                      onUpdateFilter({
                        routeCategory: filter.routeCategory === 'One Way' ? 'All' : 'One Way',
                      })
                    }
                    className="flex cursor-pointer items-center gap-2 text-slate-200 hover:text-white"
                  >
                    <span className="h-3 w-3 rounded-full bg-[#0080FF]" />
                    <span>One Way (89.88%)</span>
                  </div>
                  <div
                    onClick={() =>
                      onUpdateFilter({
                        routeCategory: filter.routeCategory === 'Round Trip' ? 'All' : 'Round Trip',
                      })
                    }
                    className="flex cursor-pointer items-center gap-2 text-slate-200 hover:text-white"
                  >
                    <span className="h-3 w-3 rounded-full bg-[#0D3B85]" />
                    <span>Round Trip (10.12%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Bike Usage by Rider Type & Top Bike Pickup Stations */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Chart 4: Bike Usage by Rider Type (Horizontal Bar Chart) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Bike Usage by Rider Type
                </h3>
                <span className="text-[11px] text-slate-400">passholder_type</span>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={riderTypeData}
                    margin={{ top: 10, right: 25, left: 35, bottom: 5 }}
                    onClick={(e: any) => {
                      if (e && e.activePayload && e.activePayload[0]) {
                        const clickedType = e.activePayload[0].payload.type as PassholderType;
                        onUpdateFilter({
                          passholderType: filter.passholderType === clickedType ? 'All' : clickedType,
                        });
                      }
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                    <XAxis
                      type="number"
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      tickFormatter={(v) => `${v / 1000}K`}
                      domain={[0, 40000]}
                    />
                    <YAxis
                      dataKey="type"
                      type="category"
                      stroke="#94a3b8"
                      tick={{ fill: '#e2e8f0', fontSize: 11 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#0080FF',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '12px',
                      }}
                      formatter={(val: number) => [`${val.toLocaleString()} riders`, 'Count']}
                    />
                    <Bar dataKey="trips" fill="#0080FF" radius={[0, 4, 4, 0]}>
                      {riderTypeData.map((entry, index) => (
                        <Cell
                          key={`bar-${index}`}
                          fill={filter.passholderType === entry.type ? '#38bdf8' : '#0080FF'}
                          className="cursor-pointer transition-colors hover:fill-cyan-400"
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center text-[11px] text-slate-400">Total Bike Trips</div>
            </div>

            {/* Chart 5: Top Bike Pickup Stations (Area / Spike Chart) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Top Bike Pickup Stations
                </h3>
                <span className="text-[11px] text-slate-400">By start_station_id</span>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={stationDistributionData}
                    margin={{ top: 10, right: 15, left: -15, bottom: 5 }}
                  >
                    <defs>
                      <linearGradient id="stationAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0080FF" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#0080FF" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis
                      dataKey="stationId"
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      domain={[3000, 4200]}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      domain={[0, 2500]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#0080FF',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '12px',
                      }}
                      formatter={(val: number, name: string, item: any) => [
                        `${val.toLocaleString()} trips`,
                        item.payload.name,
                      ]}
                      labelFormatter={(label) => `Station ID #${label}`}
                    />
                    <Area
                      type="monotone"
                      dataKey="trips"
                      stroke="#0080FF"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#stationAreaGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center text-[11px] text-slate-400">start_station_id</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

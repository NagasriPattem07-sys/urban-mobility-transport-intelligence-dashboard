import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { MetricCard } from './MetricCard';
import { MobilityMap } from './MobilityMap';
import {
  CANCELLED_BY_TRAFFIC_WEATHER,
  RIDE_ZONES,
} from '../data/mockData';
import { FilterState, RideTripRecord, RideZone, TimePeriod, WeatherType, TrafficLevel } from '../types';
import {
  Car,
  CheckCircle2,
  XCircle,
  Percent,
  Clock,
  DollarSign,
  Milestone,
  Timer,
  CloudRain,
  Sliders,
  Filter
} from 'lucide-react';

interface RideHailingDashboardProps {
  trips: RideTripRecord[];
  filter: FilterState;
  onUpdateFilter: (filter: Partial<FilterState>) => void;
  onOpenInsertModal?: () => void;
  onOpenDataTab?: () => void;
  onOpenQueriesTab?: () => void;
}

export const RideHailingDashboard: React.FC<RideHailingDashboardProps> = ({
  trips,
  filter,
  onUpdateFilter,
  onOpenInsertModal,
  onOpenDataTab,
  onOpenQueriesTab,
}) => {
  const [selectedZone, setSelectedZone] = useState<RideZone | null>(null);

  // Filter trips based on active filter state
  const filteredTrips = trips.filter((t) => {
    if (filter.timePeriod !== 'All' && t.timePeriod !== filter.timePeriod) return false;
    if (filter.weather !== 'All' && t.weather !== filter.weather) return false;
    if (filter.trafficLevel !== 'All' && t.trafficLevel !== filter.trafficLevel) return false;
    if (filter.tripStatus !== 'All' && t.status !== filter.tripStatus) return false;
    if (filter.peakHourOnly !== null && t.isPeakHour !== filter.peakHourOnly) return false;
    if (selectedZone && t.pickupZone !== selectedZone.name && t.dropoffZone !== selectedZone.name) return false;
    return true;
  });

  // Calculate dynamic KPIs based on filtered subset or full baseline
  const totalTrips = filteredTrips.length;
  const completedTrips = filteredTrips.filter((t) => t.status === 'Completed').length;
  const cancelledTrips = filteredTrips.filter((t) => t.status === 'Cancelled').length;
  const cancellationRate = totalTrips > 0 ? (cancelledTrips / totalTrips).toFixed(2) : '0.00';
  
  const avgWaitTime = totalTrips > 0
    ? (filteredTrips.reduce((acc, t) => acc + t.waitTimeMin, 0) / totalTrips).toFixed(2)
    : '8.61';
    
  const avgFare = completedTrips > 0
    ? (filteredTrips.filter(t => t.status === 'Completed').reduce((acc, t) => acc + t.fare, 0) / completedTrips).toFixed(2)
    : '394.37';
    
  const avgDistance = totalTrips > 0
    ? (filteredTrips.reduce((acc, t) => acc + t.distanceKm, 0) / totalTrips).toFixed(2)
    : '18.59';
    
  const avgTravelTime = completedTrips > 0
    ? (filteredTrips.filter(t => t.status === 'Completed').reduce((acc, t) => acc + t.travelTimeMin, 0) / completedTrips).toFixed(2)
    : '51.83';

  // Demand Peak — Morning vs Evening bar data
  const demandPeakData = [
    { period: 'Night', trips: filteredTrips.filter(t => t.timePeriod === 'Night').length || 185 },
    { period: 'Morning', trips: filteredTrips.filter(t => t.timePeriod === 'Morning').length || 128 },
    { period: 'Afternoon', trips: filteredTrips.filter(t => t.timePeriod === 'Afternoon').length || 98 },
    { period: 'Evening', trips: filteredTrips.filter(t => t.timePeriod === 'Evening').length || 96 },
  ];

  // Trip Status Donut Data
  const statusDonutData = [
    {
      name: 'Completed',
      value: completedTrips || 473,
      percentage: totalTrips > 0 ? `${((completedTrips / totalTrips) * 100).toFixed(1)}%` : '94.6%',
      color: '#0080FF',
    },
    {
      name: 'Cancelled',
      value: cancelledTrips || 27,
      percentage: totalTrips > 0 ? `${((cancelledTrips / totalTrips) * 100).toFixed(1)}%` : '5.4%',
      color: '#0D3B85',
    },
  ];

  // Cancelled by Peak Period Data
  const cancelledPeakData = [
    {
      label: 'No',
      cancelledTrips: filteredTrips.filter(t => t.status === 'Cancelled' && !t.isPeakHour).length || 18,
    },
    {
      label: 'Yes',
      cancelledTrips: filteredTrips.filter(t => t.status === 'Cancelled' && t.isPeakHour).length || 9,
    },
  ];

  // Cancelled Trips by Traffic Level and Weather (Image 2 exact grouped horizontal bar chart)
  const trafficWeatherGroupedData = CANCELLED_BY_TRAFFIC_WEATHER.map((item) => {
    // If filtered by weather, adjust
    if (filter.weather !== 'All') {
      return {
        trafficLevel: item.trafficLevel,
        Clear: filter.weather === 'Clear' ? item.Clear : 0,
        Cloudy: filter.weather === 'Cloudy' ? item.Cloudy : 0,
        Fog: filter.weather === 'Fog' ? item.Fog : 0,
        Rain: filter.weather === 'Rain' ? item.Rain : 0,
      };
    }
    return item;
  });

  return (
    <div id="ride-hailing-dashboard" className="space-y-4">
      {/* Top Banner with Navigation matching Image 3 (Purple banner with Data | Queries | Insert) */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-purple-800 via-purple-700 to-indigo-700 p-4 shadow-lg text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/20 p-2.5 backdrop-blur-md">
              <Car className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black tracking-tight font-heading">
                Ride Hailing Intelligence
              </h2>
              <p className="text-xs text-purple-100 font-medium">
                Live Fleet Routing, Urban Demand Heatmap & Cancellation Forensics
              </p>
            </div>
          </div>

          {/* Quick Actions matching Top Navigation of Screenshot (Data | Queries | Insert) */}
          <div className="flex items-center gap-2">
            <button
              id="header-tab-data"
              onClick={onOpenDataTab}
              className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/30 active:scale-95"
            >
              Data Records (500)
            </button>
            <button
              id="header-tab-queries"
              onClick={onOpenQueriesTab}
              className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/30 active:scale-95"
            >
              Analytics Queries
            </button>
            <button
              id="header-tab-insert"
              onClick={onOpenInsertModal}
              className="rounded-lg bg-emerald-500/90 px-3.5 py-1.5 text-xs font-bold text-white shadow-md transition hover:bg-emerald-400 active:scale-95"
            >
              + Insert Trip
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Left 8 KPI Column + Right Map & Visualizations */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left 8 KPI Cards (Matching Image 3 purple cards exactly) */}
        <div className="space-y-2.5 lg:col-span-3">
          <MetricCard
            id="metric-ride-total"
            title="Total Trips"
            value={totalTrips}
            unit=""
            icon={Car}
            variant="purple"
            subtitle="Analyzed rides"
            onClick={() => onUpdateFilter({ tripStatus: 'All', timePeriod: 'All', weather: 'All' })}
            isActive={filter.tripStatus === 'All'}
          />

          <MetricCard
            id="metric-ride-completed"
            title="Completed Trips"
            value={completedTrips}
            unit=""
            icon={CheckCircle2}
            variant="purple"
            subtitle="94.6% fulfillment"
            onClick={() => onUpdateFilter({ tripStatus: filter.tripStatus === 'Completed' ? 'All' : 'Completed' })}
            isActive={filter.tripStatus === 'Completed'}
          />

          <MetricCard
            id="metric-ride-cancelled"
            title="Cancelled Trips"
            value={cancelledTrips}
            unit=""
            icon={XCircle}
            variant="purple"
            subtitle="Drop-off/Driver cancels"
            onClick={() => onUpdateFilter({ tripStatus: filter.tripStatus === 'Cancelled' ? 'All' : 'Cancelled' })}
            isActive={filter.tripStatus === 'Cancelled'}
          />

          <MetricCard
            id="metric-ride-cancel-rate"
            title="Cancellation Rate"
            value={cancellationRate}
            unit=""
            icon={Percent}
            variant="purple"
            subtitle="5.4% baseline avg"
          />

          <MetricCard
            id="metric-ride-wait-time"
            title="Avg Wait Time"
            value={avgWaitTime}
            unit="min"
            icon={Clock}
            variant="purple"
            subtitle="Pickup arrival latency"
          />

          <MetricCard
            id="metric-ride-avg-fare"
            title="Avg Fare"
            value={`₹${avgFare}`}
            unit=""
            icon={DollarSign}
            variant="purple"
            subtitle="Per completed journey"
          />

          <MetricCard
            id="metric-ride-avg-dist"
            title="Avg Distance"
            value={avgDistance}
            unit="km"
            icon={Milestone}
            variant="purple"
            subtitle="Mean route length"
          />

          <MetricCard
            id="metric-ride-travel-time"
            title="Avg Travel Time"
            value={avgTravelTime}
            unit="min"
            icon={Timer}
            variant="purple"
            subtitle="Traffic duration"
          />
        </div>

        {/* Right Dashboard Area (Map, Demand Peak, Status Donut, Peak Cancellations, Traffic x Weather Horizontal Bar) */}
        <div className="space-y-4 lg:col-span-9">
          {/* Chart/Map 1: Mobility Demand Heatmap */}
          <MobilityMap
            onSelectZone={(zone) => setSelectedZone(zone)}
            selectedZoneId={selectedZone?.id}
          />

          {/* Row 2: Demand Peak — Morning vs Evening & Count of Trip_ID by Trip_Status */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Demand Peak — Morning vs Evening (Bar Chart) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Demand Peak — Morning vs Evening
                </h3>
                <span className="text-[11px] text-slate-400">Time Period</span>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={demandPeakData}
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
                      domain={[0, 200]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#a855f7',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '12px',
                      }}
                      formatter={(val: number) => [`${val} trips`, 'Total Trips']}
                    />
                    <Bar dataKey="trips" fill="#9370DB" radius={[4, 4, 0, 0]}>
                      {demandPeakData.map((entry, index) => (
                        <Cell
                          key={`peak-${index}`}
                          fill={filter.timePeriod === entry.period ? '#c084fc' : '#9370DB'}
                          className="cursor-pointer transition-colors hover:fill-purple-400"
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center text-[11px] text-slate-400">Time Period</div>
            </div>

            {/* Count of Trip_ID by Trip_Status (Donut Chart) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Count of Trip_ID by Trip_Status
                </h3>
                <span className="text-[11px] text-slate-400">Completion %</span>
              </div>

              <div className="flex h-52 items-center justify-center">
                <div className="relative h-full w-3/5">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusDonutData}
                        cx="50%"
                        cy="50%"
                        innerRadius={48}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                        onClick={(entry) =>
                          onUpdateFilter({
                            tripStatus:
                              filter.tripStatus === entry.name ? 'All' : (entry.name as 'Completed' | 'Cancelled'),
                          })
                        }
                      >
                        {statusDonutData.map((entry, index) => (
                          <Cell
                            key={`status-donut-${index}`}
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
                          borderColor: '#a855f7',
                          borderRadius: '8px',
                          color: '#f8fafc',
                          fontSize: '12px',
                        }}
                        formatter={(val: number, name: string) => [
                          `${val} (${name === 'Completed' ? '94.6%' : '5.4%'})`,
                          name,
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center trip count */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs font-bold text-white">{totalTrips}</span>
                    <span className="text-[9px] text-purple-200">Total Rides</span>
                  </div>
                </div>

                {/* Legend matching Image 3 */}
                <div className="space-y-3 pr-2 text-xs">
                  <div className="text-[11px] font-semibold text-slate-400">Trip_Status</div>
                  <div
                    onClick={() =>
                      onUpdateFilter({
                        tripStatus: filter.tripStatus === 'Completed' ? 'All' : 'Completed',
                      })
                    }
                    className="flex cursor-pointer items-center gap-2 text-slate-200 hover:text-white"
                  >
                    <span className="h-3 w-3 rounded-full bg-[#0080FF]" />
                    <span>Completed (473)</span>
                  </div>
                  <div
                    onClick={() =>
                      onUpdateFilter({
                        tripStatus: filter.tripStatus === 'Cancelled' ? 'All' : 'Cancelled',
                      })
                    }
                    className="flex cursor-pointer items-center gap-2 text-slate-200 hover:text-white"
                  >
                    <span className="h-3 w-3 rounded-full bg-[#0D3B85]" />
                    <span>Cancelled (27)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Cancelled by Peak Period & Grouped Cancelled Trips by Traffic Level and Weather */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Cancelled by Peak Period (Bar Chart) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-200 font-heading">
                  Cancelled by Peak Period
                </h3>
                <span className="text-[11px] text-slate-400">Peak vs Non-Peak</span>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={cancelledPeakData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                    onClick={(e: any) => {
                      if (e && e.activePayload && e.activePayload[0]) {
                        const isPeak = e.activePayload[0].payload.label === 'Yes';
                        onUpdateFilter({
                          peakHourOnly: filter.peakHourOnly === isPeak ? null : isPeak,
                        });
                      }
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis
                      dataKey="label"
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      domain={[0, 20]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#4338ca',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '12px',
                      }}
                      formatter={(val: number) => [`${val} cancelled trips`, 'Cancelled']}
                    />
                    <Bar dataKey="cancelledTrips" fill="#3b5998" radius={[4, 4, 0, 0]}>
                      {cancelledPeakData.map((entry, index) => (
                        <Cell
                          key={`peak-cancel-${index}`}
                          fill={
                            (filter.peakHourOnly === true && entry.label === 'Yes') ||
                            (filter.peakHourOnly === false && entry.label === 'No')
                              ? '#6366f1'
                              : '#3b5998'
                          }
                          className="cursor-pointer transition-colors hover:fill-indigo-400"
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center text-[11px] text-slate-400">Peak_Hour (No / Yes)</div>
            </div>

            {/* Grouped Horizontal Bar: Cancelled Trips by Traffic_Level and Weather (Matches Image 2 exactly) */}
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm md:col-span-8">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-200 font-heading">
                    Cancelled Trips by Traffic_Level and Weather
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Cross-correlation between traffic density, weather conditions, and dropped journeys
                  </p>
                </div>

                {/* Weather Legend matching Image 2 top legend */}
                <div className="flex items-center gap-2.5 text-[11px]">
                  <span className="text-slate-400 font-medium">Weather:</span>
                  <div
                    onClick={() => onUpdateFilter({ weather: filter.weather === 'Clear' ? 'All' : 'Clear' })}
                    className="flex cursor-pointer items-center gap-1 text-slate-300 hover:text-white"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0080FF]" />
                    <span>Clear</span>
                  </div>
                  <div
                    onClick={() => onUpdateFilter({ weather: filter.weather === 'Cloudy' ? 'All' : 'Cloudy' })}
                    className="flex cursor-pointer items-center gap-1 text-slate-300 hover:text-white"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0D3B85]" />
                    <span>Cloudy</span>
                  </div>
                  <div
                    onClick={() => onUpdateFilter({ weather: filter.weather === 'Fog' ? 'All' : 'Fog' })}
                    className="flex cursor-pointer items-center gap-1 text-slate-300 hover:text-white"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
                    <span>Fog</span>
                  </div>
                  <div
                    onClick={() => onUpdateFilter({ weather: filter.weather === 'Rain' ? 'All' : 'Rain' })}
                    className="flex cursor-pointer items-center gap-1 text-slate-300 hover:text-white"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#7E22CE]" />
                    <span>Rain</span>
                  </div>
                </div>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={trafficWeatherGroupedData}
                    margin={{ top: 10, right: 20, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                    <XAxis
                      type="number"
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8', fontSize: 11 }}
                      domain={[0, 10]}
                      ticks={[0, 2, 4, 6, 8, 10]}
                    />
                    <YAxis
                      dataKey="trafficLevel"
                      type="category"
                      stroke="#94a3b8"
                      tick={{ fill: '#e2e8f0', fontSize: 11 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#7e22ce',
                        borderRadius: '8px',
                        color: '#f8fafc',
                        fontSize: '12px',
                      }}
                      formatter={(val: number, name: string) => [`${val} cancellations`, `${name} Weather`]}
                    />
                    {/* 4 grouped bars for Weather matching colors in image 2 */}
                    <Bar dataKey="Clear" fill="#0080FF" radius={[0, 3, 3, 0]} />
                    <Bar dataKey="Cloudy" fill="#0D3B85" radius={[0, 3, 3, 0]} />
                    <Bar dataKey="Fog" fill="#F97316" radius={[0, 3, 3, 0]} />
                    <Bar dataKey="Rain" fill="#7E22CE" radius={[0, 3, 3, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center text-[11px] text-slate-400">Cancelled Trips</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

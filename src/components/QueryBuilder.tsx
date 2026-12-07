import React, { useState } from 'react';
import { RideTripRecord, BikeStation } from '../types';
import { BIKE_STATIONS } from '../data/mockData';
import {
  Code,
  Play,
  Sparkles,
  BarChart3,
  CheckCircle,
  Clock,
  Terminal,
  Database,
  ArrowRight
} from 'lucide-react';

interface QueryBuilderProps {
  trips: RideTripRecord[];
}

interface QueryPreset {
  id: string;
  title: string;
  description: string;
  sql: string;
  run: (trips: RideTripRecord[]) => {
    columns: string[];
    rows: Array<Record<string, any>>;
    summary: string;
  };
}

export const QueryBuilder: React.FC<QueryBuilderProps> = ({ trips }) => {
  const queryPresets: QueryPreset[] = [
    {
      id: 'q1',
      title: 'Weather Impact on Trip Cancellations',
      description: 'Breakdown of completed vs cancelled rides grouped by weather condition',
      sql: `SELECT weather, 
       COUNT(*) AS total_trips,
       SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancellations,
       ROUND(AVG(CASE WHEN status = 'Cancelled' THEN 1.0 ELSE 0.0 END) * 100, 2) AS cancel_rate_pct
FROM ride_trips
GROUP BY weather
ORDER BY cancel_rate_pct DESC;`,
      run: (data) => {
        const weathers = ['Clear', 'Cloudy', 'Fog', 'Rain'];
        const rows = weathers.map((w) => {
          const subset = data.filter((t) => t.weather === w);
          const total = subset.length;
          const cancelled = subset.filter((t) => t.status === 'Cancelled').length;
          const rate = total > 0 ? ((cancelled / total) * 100).toFixed(1) : '0.0';
          return {
            Weather: w,
            'Total Rides': total,
            Cancelled: cancelled,
            'Cancel Rate (%)': `${rate}%`,
            'Avg Fare (₹)': (
              subset.reduce((a, b) => a + b.fare, 0) / (total || 1)
            ).toFixed(2),
          };
        });
        return {
          columns: ['Weather', 'Total Rides', 'Cancelled', 'Cancel Rate (%)', 'Avg Fare (₹)'],
          rows,
          summary: 'Highest absolute cancellations occur during Medium traffic Clear & Rainy conditions.',
        };
      },
    },
    {
      id: 'q2',
      title: 'Peak Hour Congestion & Wait Times',
      description: 'Evaluate latency penalty and surge pricing during urban rush hours',
      sql: `SELECT is_peak_hour,
       COUNT(*) AS rides,
       ROUND(AVG(wait_time_min), 2) AS avg_wait_min,
       ROUND(AVG(fare), 2) AS avg_fare_inr,
       ROUND(AVG(travel_time_min), 2) AS avg_travel_min
FROM ride_trips
GROUP BY is_peak_hour;`,
      run: (data) => {
        const peak = data.filter((t) => t.isPeakHour);
        const offPeak = data.filter((t) => !t.isPeakHour);
        const avgWPeak = (peak.reduce((a, b) => a + b.waitTimeMin, 0) / (peak.length || 1)).toFixed(2);
        const avgWOff = (offPeak.reduce((a, b) => a + b.waitTimeMin, 0) / (offPeak.length || 1)).toFixed(2);
        const avgFPeak = (peak.reduce((a, b) => a + b.fare, 0) / (peak.length || 1)).toFixed(2);
        const avgFOff = (offPeak.reduce((a, b) => a + b.fare, 0) / (offPeak.length || 1)).toFixed(2);

        return {
          columns: ['Peak Period', 'Total Rides', 'Avg Wait (min)', 'Avg Fare (₹)', 'Cancellation Count'],
          rows: [
            {
              'Peak Period': 'Peak Rush Hours (Yes)',
              'Total Rides': peak.length,
              'Avg Wait (min)': `${avgWPeak} min`,
              'Avg Fare (₹)': `₹${avgFPeak}`,
              'Cancellation Count': peak.filter((t) => t.status === 'Cancelled').length,
            },
            {
              'Peak Period': 'Off-Peak Hours (No)',
              'Total Rides': offPeak.length,
              'Avg Wait (min)': `${avgWOff} min`,
              'Avg Fare (₹)': `₹${avgFOff}`,
              'Cancellation Count': offPeak.filter((t) => t.status === 'Cancelled').length,
            },
          ],
          summary: 'Peak hours exhibit ~42% higher average wait times due to corridor congestion.',
        };
      },
    },
    {
      id: 'q3',
      title: 'Top 5 Busiest Bike Docking Hubs',
      description: 'Capacity and active inventory distribution for primary bikeshare stations',
      sql: `SELECT station_id, station_name, total_trips, available_bikes, capacity,
       ROUND((available_bikes * 100.0 / capacity), 1) AS stock_pct
FROM bike_stations
ORDER BY total_trips DESC
LIMIT 5;`,
      run: () => {
        const sorted = [...BIKE_STATIONS].sort((a, b) => b.totalTrips - a.totalTrips).slice(0, 5);
        return {
          columns: ['Station ID', 'Station Name', 'Total Trips', 'Available Bikes', 'Capacity', 'Stock Health'],
          rows: sorted.map((s) => ({
            'Station ID': `#${s.id}`,
            'Station Name': s.name,
            'Total Trips': s.totalTrips.toLocaleString(),
            'Available Bikes': s.availableBikes,
            Capacity: s.capacity,
            'Stock Health': `${Math.round((s.availableBikes / s.capacity) * 100)}% Stocked`,
          })),
          summary: 'Downtown Central #3005 and Metro Terminal #3006 lead with over 4,400 combined pickups.',
        };
      },
    },
    {
      id: 'q4',
      title: 'Revenue Loss Analysis from Cancelled Trips',
      description: 'Estimated uncaptured gross bookings grouped by Traffic Density Level',
      sql: `SELECT traffic_level,
       COUNT(*) AS cancelled_count,
       ROUND(SUM(distance_km * 18.5), 2) AS estimated_lost_revenue_inr
FROM ride_trips
WHERE status = 'Cancelled'
GROUP BY traffic_level;`,
      run: (data) => {
        const traffics = ['Medium', 'Low', 'High'] as const;
        const rows = traffics.map((lvl) => {
          const subset = data.filter((t) => t.status === 'Cancelled' && t.trafficLevel === lvl);
          const lostRevenue = subset.reduce((acc, t) => acc + t.distanceKm * 21.5, 0);
          return {
            'Traffic Level': lvl,
            'Cancelled Trips': subset.length,
            'Mean Dist (km)': (subset.reduce((a, b) => a + b.distanceKm, 0) / (subset.length || 1)).toFixed(1),
            'Est. Lost Revenue': `₹${lostRevenue.toFixed(2)}`,
          };
        });
        return {
          columns: ['Traffic Level', 'Cancelled Trips', 'Mean Dist (km)', 'Est. Lost Revenue'],
          rows,
          summary: 'Medium traffic accounts for 14 cancellations resulting in ₹5,800+ uncaptured revenue.',
        };
      },
    },
  ];

  const [selectedPreset, setSelectedPreset] = useState<QueryPreset>(queryPresets[0]);
  const [activeResult, setActiveResult] = useState<{
    columns: string[];
    rows: Array<Record<string, any>>;
    summary: string;
  }>(queryPresets[0].run(trips));
  const [isExecuting, setIsExecuting] = useState(false);

  const handleRunQuery = (preset: QueryPreset) => {
    setSelectedPreset(preset);
    setIsExecuting(true);
    setTimeout(() => {
      setActiveResult(preset.run(trips));
      setIsExecuting(false);
    }, 250);
  };

  return (
    <div id="query-analytics-engine" className="space-y-4">
      {/* Query Engine Header */}
      <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-purple-600/30 p-2 text-purple-400 border border-purple-500/40">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Mobility SQL & Analytical Query Engine
            </h3>
            <p className="text-xs text-slate-400">
              Execute real-time aggregation queries on trip records, route statistics, and traffic correlations
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Presets Menu */}
        <div className="space-y-2 lg:col-span-4">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            Query Catalog
          </div>
          {queryPresets.map((preset) => {
            const isSelected = selectedPreset.id === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => handleRunQuery(preset)}
                className={`w-full text-left rounded-xl p-3.5 border transition-all ${
                  isSelected
                    ? 'border-purple-500/60 bg-purple-950/40 shadow-md shadow-purple-950/50'
                    : 'border-slate-800 bg-slate-900/70 hover:border-slate-700 hover:bg-slate-850'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="font-heading text-sm font-semibold text-white">
                    {preset.title}
                  </div>
                  {isSelected && <Sparkles className="h-4 w-4 text-purple-400 shrink-0" />}
                </div>
                <div className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {preset.description}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: SQL Editor & Result View */}
        <div className="space-y-4 lg:col-span-8">
          {/* Code/SQL Block */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-950 p-4 shadow-inner">
            <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Database className="h-3.5 w-3.5 text-purple-400" />
                <span>SQL Query Execution Plan</span>
              </div>
              <button
                onClick={() => handleRunQuery(selectedPreset)}
                disabled={isExecuting}
                className="flex items-center gap-1.5 rounded-md bg-purple-600 px-3 py-1 text-xs font-bold text-white shadow transition hover:bg-purple-500 disabled:opacity-50"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>{isExecuting ? 'Running...' : 'Execute SQL'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto font-mono text-xs text-purple-200/90 leading-relaxed">
              <code>{selectedPreset.sql}</code>
            </pre>
          </div>

          {/* Execution Result Table */}
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-md backdrop-blur-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold text-slate-200">Query Results ({activeResult.rows.length} rows)</span>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">0.018s latency</span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="border-b border-slate-800 bg-slate-900/80 text-[11px] font-bold text-slate-400">
                  <tr>
                    {activeResult.columns.map((col) => (
                      <th key={col} className="px-4 py-2.5">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {activeResult.rows.map((row, idx) => (
                    <tr key={`res-${idx}`} className="hover:bg-slate-900/40">
                      {activeResult.columns.map((col) => (
                        <td key={col} className="px-4 py-2.5 font-medium">
                          {row[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 rounded-lg bg-purple-950/30 p-2.5 border border-purple-800/40 text-xs text-purple-200 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-400 shrink-0" />
              <span><strong>Key Insight:</strong> {activeResult.summary}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

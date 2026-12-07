import React, { useState, useMemo } from 'react';
import { RideTripRecord, FilterState } from '../types';
import {
  Search,
  Download,
  ArrowUpDown,
  CheckCircle2,
  XCircle,
  Eye,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Sun,
  Cloud,
  CloudFog,
  CloudRain,
  Car
} from 'lucide-react';

interface DataTableProps {
  trips: RideTripRecord[];
  filter: FilterState;
  onUpdateFilter: (filter: Partial<FilterState>) => void;
}

export const DataTable: React.FC<DataTableProps> = ({
  trips,
  filter,
  onUpdateFilter,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof RideTripRecord>('timestamp');
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTrip, setSelectedTrip] = useState<RideTripRecord | null>(null);
  const pageSize = 12;

  // Filter & Search
  const filteredData = useMemo(() => {
    return trips.filter((t) => {
      if (filter.timePeriod !== 'All' && t.timePeriod !== filter.timePeriod) return false;
      if (filter.weather !== 'All' && t.weather !== filter.weather) return false;
      if (filter.trafficLevel !== 'All' && t.trafficLevel !== filter.trafficLevel) return false;
      if (filter.tripStatus !== 'All' && t.status !== filter.tripStatus) return false;
      if (filter.peakHourOnly !== null && t.isPeakHour !== filter.peakHourOnly) return false;

      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        return (
          t.tripId.toLowerCase().includes(query) ||
          t.pickupZone.toLowerCase().includes(query) ||
          t.dropoffZone.toLowerCase().includes(query) ||
          t.weather.toLowerCase().includes(query) ||
          t.trafficLevel.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [trips, filter, searchTerm]);

  // Sort
  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (valA === undefined) return 1;
      if (valB === undefined) return -1;
      if (valA < valB) return sortAsc ? -1 : 1;
      if (valA > valB) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortField, sortAsc]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (field: keyof RideTripRecord) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  // CSV Export
  const exportToCSV = () => {
    const headers = [
      'Trip ID',
      'Timestamp',
      'Time Period',
      'Status',
      'Peak Hour',
      'Traffic Level',
      'Weather',
      'Fare (INR)',
      'Distance (km)',
      'Travel Time (min)',
      'Wait Time (min)',
      'Pickup Zone',
      'Dropoff Zone',
    ];
    const rows = sortedData.map((t) => [
      t.tripId,
      t.timestamp,
      t.timePeriod,
      t.status,
      t.isPeakHour ? 'Yes' : 'No',
      t.trafficLevel,
      t.weather,
      t.fare,
      t.distanceKm,
      t.travelTimeMin,
      t.waitTimeMin,
      `"${t.pickupZone}"`,
      `"${t.dropoffZone}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `mobility_trips_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="data-explorer-table-container" className="space-y-4">
      {/* Table Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-sm backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              id="trip-search-input"
              type="text"
              placeholder="Search Trip ID, Zone, Weather..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-64 rounded-lg border border-slate-700 bg-slate-950 py-1.5 pr-3 pl-9 text-xs text-slate-200 placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          <div className="text-xs text-slate-400">
            Showing <strong className="text-white">{sortedData.length}</strong> of{' '}
            <strong className="text-white">{trips.length}</strong> trips
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="export-csv-btn"
            onClick={exportToCSV}
            className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 border border-slate-700 transition hover:bg-slate-700 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-emerald-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table Grid */}
      <div className="overflow-x-auto rounded-xl border border-slate-700/60 bg-slate-900/90 shadow-md">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="border-b border-slate-800 bg-slate-950/80 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
            <tr>
              <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('tripId')}>
                <div className="flex items-center gap-1">
                  <span>Trip ID</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('timestamp')}>
                <div className="flex items-center gap-1">
                  <span>Timestamp</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th className="px-4 py-3">Period</th>
              <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('status')}>
                <div className="flex items-center gap-1">
                  <span>Status</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th className="px-4 py-3">Traffic</th>
              <th className="px-4 py-3">Weather</th>
              <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('fare')}>
                <div className="flex items-center gap-1">
                  <span>Fare</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('distanceKm')}>
                <div className="flex items-center gap-1">
                  <span>Distance</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th className="px-4 py-3 cursor-pointer hover:text-white" onClick={() => handleSort('travelTimeMin')}>
                <div className="flex items-center gap-1">
                  <span>Travel</span>
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th className="px-4 py-3">Pickup Zone</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {paginatedData.map((trip) => {
              const isCancelled = trip.status === 'Cancelled';
              return (
                <tr
                  key={trip.tripId}
                  className="transition-colors hover:bg-slate-800/50 group"
                >
                  <td className="px-4 py-3 font-mono font-semibold text-purple-400">
                    {trip.tripId}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{trip.timestamp}</td>
                  <td className="px-4 py-3">
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                      {trip.timePeriod}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {isCancelled ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2 py-0.5 text-[11px] font-semibold text-rose-300 border border-rose-500/30">
                        <XCircle className="h-3 w-3" /> Cancelled
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="h-3 w-3" /> Completed
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        trip.trafficLevel === 'High'
                          ? 'bg-rose-950 text-rose-300 border border-rose-800'
                          : trip.trafficLevel === 'Medium'
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      }`}
                    >
                      {trip.trafficLevel}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      {trip.weather === 'Clear' && <Sun className="h-3 w-3 text-amber-400" />}
                      {trip.weather === 'Cloudy' && <Cloud className="h-3 w-3 text-sky-400" />}
                      {trip.weather === 'Fog' && <CloudFog className="h-3 w-3 text-orange-400" />}
                      {trip.weather === 'Rain' && <CloudRain className="h-3 w-3 text-purple-400" />}
                      <span>{trip.weather}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-white">
                    {isCancelled ? '—' : `₹${trip.fare}`}
                  </td>
                  <td className="px-4 py-3">{trip.distanceKm} km</td>
                  <td className="px-4 py-3">{isCancelled ? '—' : `${trip.travelTimeMin}m`}</td>
                  <td className="px-4 py-3 text-slate-300">{trip.pickupZone.split('/')[0]}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelectedTrip(trip)}
                      className="rounded bg-slate-800 p-1 text-slate-400 transition hover:bg-purple-600 hover:text-white"
                      title="Inspect Trip"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      <div className="flex items-center justify-between rounded-xl border border-slate-700/60 bg-slate-900/90 px-4 py-3 text-xs text-slate-400 backdrop-blur-sm">
        <div>
          Page <strong className="text-white">{currentPage}</strong> of{' '}
          <strong className="text-white">{totalPages}</strong>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="flex items-center rounded-lg bg-slate-800 px-2.5 py-1 text-slate-300 disabled:opacity-40 hover:bg-slate-700"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>
          {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={`page-${pageNum}`}
                onClick={() => setCurrentPage(pageNum)}
                className={`rounded-lg px-2.5 py-1 font-semibold ${
                  currentPage === pageNum
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="flex items-center rounded-lg bg-slate-800 px-2.5 py-1 text-slate-300 disabled:opacity-40 hover:bg-slate-700"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Trip Inspector Modal */}
      {selectedTrip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-purple-400" />
                <h3 className="font-heading text-lg font-bold text-white">
                  Trip Details: {selectedTrip.tripId}
                </h3>
              </div>
              <button
                onClick={() => setSelectedTrip(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Status</div>
                <div className={`mt-1 font-bold ${selectedTrip.status === 'Completed' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {selectedTrip.status}
                </div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Time & Period</div>
                <div className="mt-1 font-bold text-white">
                  {selectedTrip.timestamp} ({selectedTrip.timePeriod})
                </div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Pickup Zone</div>
                <div className="mt-1 font-bold text-purple-300">{selectedTrip.pickupZone}</div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Dropoff Zone</div>
                <div className="mt-1 font-bold text-purple-300">{selectedTrip.dropoffZone}</div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Fare Amount</div>
                <div className="mt-1 text-base font-bold text-emerald-400">₹{selectedTrip.fare}</div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Trip Distance</div>
                <div className="mt-1 text-base font-bold text-cyan-400">{selectedTrip.distanceKm} km</div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Travel & Wait Time</div>
                <div className="mt-1 font-bold text-white">
                  {selectedTrip.travelTimeMin}m ride • {selectedTrip.waitTimeMin}m wait
                </div>
              </div>
              <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
                <div className="text-slate-400">Traffic & Weather</div>
                <div className="mt-1 font-bold text-white">
                  {selectedTrip.trafficLevel} Traffic • {selectedTrip.weather}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedTrip(null)}
                className="rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

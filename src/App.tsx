import React, { useState } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { CyclingDashboard } from './components/CyclingDashboard';
import { RideHailingDashboard } from './components/RideHailingDashboard';
import { UnifiedDashboard } from './components/UnifiedDashboard';
import { DataTable } from './components/DataTable';
import { QueryBuilder } from './components/QueryBuilder';
import { InsertTripModal } from './components/InsertTripModal';
import { generateSampleRideTrips } from './data/mockData';
import { FilterState, MobilityMode, RideTripRecord } from './types';
import { Sparkles, Info, ShieldCheck, CheckCircle } from 'lucide-react';

const INITIAL_FILTERS: FilterState = {
  timePeriod: 'All',
  weather: 'All',
  trafficLevel: 'All',
  tripStatus: 'All',
  routeCategory: 'All',
  passholderType: 'All',
  peakHourOnly: null,
  searchQuery: '',
  selectedHour: null,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<MobilityMode>('unified');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [rideTrips, setRideTrips] = useState<RideTripRecord[]>(() => generateSampleRideTrips());
  const [isInsertModalOpen, setIsInsertModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleUpdateFilter = (updated: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    showToast('All filters reset to baseline metrics');
  };

  const handleAddTrip = (newTrip: RideTripRecord) => {
    setRideTrips((prev) => [newTrip, ...prev]);
    showToast(`Trip ${newTrip.tripId} successfully logged and synchronized!`);
  };

  const hasActiveFilters =
    filters.timePeriod !== 'All' ||
    filters.weather !== 'All' ||
    filters.trafficLevel !== 'All' ||
    filters.tripStatus !== 'All' ||
    filters.routeCategory !== 'All' ||
    filters.passholderType !== 'All' ||
    filters.peakHourOnly !== null ||
    filters.selectedHour !== null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Top Main Navigation Header */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        onOpenInsert={() => setIsInsertModalOpen(true)}
        totalTripsCount={rideTrips.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Main Content Body */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Global Real-time Filter Bar */}
        <FilterBar
          filter={filters}
          onUpdateFilter={handleUpdateFilter}
          onResetFilters={handleResetFilters}
          totalFilteredCount={rideTrips.length}
          totalAvailableCount={500}
        />

        {/* Dynamic Tab Views */}
        {activeTab === 'unified' && (
          <UnifiedDashboard
            trips={rideTrips}
            filter={filters}
            onUpdateFilter={handleUpdateFilter}
            onOpenInsertModal={() => setIsInsertModalOpen(true)}
            onOpenDataTab={() => setActiveTab('data')}
            onOpenQueriesTab={() => setActiveTab('queries')}
          />
        )}

        {activeTab === 'cycling' && (
          <CyclingDashboard
            filter={filters}
            onUpdateFilter={handleUpdateFilter}
          />
        )}

        {activeTab === 'ridehailing' && (
          <RideHailingDashboard
            trips={rideTrips}
            filter={filters}
            onUpdateFilter={handleUpdateFilter}
            onOpenInsertModal={() => setIsInsertModalOpen(true)}
            onOpenDataTab={() => setActiveTab('data')}
            onOpenQueriesTab={() => setActiveTab('queries')}
          />
        )}

        {activeTab === 'data' && (
          <DataTable
            trips={rideTrips}
            filter={filters}
            onUpdateFilter={handleUpdateFilter}
          />
        )}

        {activeTab === 'queries' && (
          <QueryBuilder trips={rideTrips} />
        )}
      </main>

      {/* Insert Trip Modal */}
      <InsertTripModal
        isOpen={isInsertModalOpen}
        onClose={() => setIsInsertModalOpen(false)}
        onAddTrip={handleAddTrip}
      />

      {/* Live Toast Notification */}
      {toastMessage && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-slate-900/95 px-4 py-3 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-heading font-bold text-slate-400">Urban Mobility & Transport Intelligence</span>
            <span>•</span>
            <span>Multimodal Transit Telemetry Engine</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>55K Bike Trips</span>
            <span>•</span>
            <span>500 Ride-Hailing Trips</span>
            <span>•</span>
            <span className="text-emerald-400">94.6% Completed</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

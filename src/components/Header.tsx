import React from 'react';
import { MobilityMode, FilterState } from '../types';
import {
  Bike,
  Car,
  LayoutDashboard,
  Database,
  Terminal,
  PlusCircle,
  Activity,
  Layers,
  Sparkles,
  RotateCcw
} from 'lucide-react';

interface HeaderProps {
  activeTab: MobilityMode;
  onSelectTab: (tab: MobilityMode) => void;
  onOpenInsert: () => void;
  totalTripsCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenInsert,
  totalTripsCount,
  hasActiveFilters,
  onResetFilters,
}) => {
  const navTabs: Array<{ id: MobilityMode; label: string; icon: any; countBadge?: string; color?: string }> = [
    { id: 'unified', label: 'All-in-One Combined', icon: LayoutDashboard },
    { id: 'cycling', label: 'Cycling & Micromobility', icon: Bike, countBadge: '55K', color: 'text-cyan-400' },
    { id: 'ridehailing', label: 'Ride Hailing Intelligence', icon: Car, countBadge: '500', color: 'text-purple-400' },
    { id: 'data', label: 'Data Records', icon: Database },
    { id: 'queries', label: 'Queries & Insights', icon: Terminal },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand & Title */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-indigo-500 shadow-md shadow-purple-900/30">
              <Layers className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-lg font-extrabold text-white tracking-tight">
                  Urban Mobility Intelligence
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Sync
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Unified Multimodal Transit & Demand Analytics Engine
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <nav className="hidden lg:flex items-center gap-1 rounded-xl bg-slate-900/90 p-1 border border-slate-800">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-white' : tab.color || 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                  {tab.countBadge && (
                    <span
                      className={`rounded px-1.5 py-0.2 text-[10px] font-mono font-bold ${
                        isActive ? 'bg-white/25 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {tab.countBadge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              id="global-insert-btn"
              onClick={onOpenInsert}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-900/30 transition hover:bg-emerald-500 active:scale-95"
            >
              <PlusCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Insert Trip</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex lg:hidden overflow-x-auto py-2 gap-1 border-t border-slate-800/80">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={`mob-${tab.id}`}
                onClick={() => onSelectTab(tab.id)}
                className={`whitespace-nowrap flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                  isActive
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-900 text-slate-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

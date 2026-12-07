import React, { useState, useEffect } from 'react';
import { RIDE_ZONES, BIKE_STATIONS } from '../data/mockData';
import { RideZone, BikeStation } from '../types';
import { MapPin, Navigation, Layers, Flame, Users, Clock, Compass, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

interface MobilityMapProps {
  onSelectZone?: (zone: RideZone | null) => void;
  selectedZoneId?: string | null;
  mode?: 'all' | 'heatmap' | 'stations' | 'traffic';
}

export const MobilityMap: React.FC<MobilityMapProps> = ({
  onSelectZone,
  selectedZoneId,
  mode = 'heatmap',
}) => {
  const [activeZone, setActiveZone] = useState<RideZone | null>(null);
  const [activeStation, setActiveStation] = useState<BikeStation | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showStations, setShowStations] = useState(true);
  const [showVehicles, setShowVehicles] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [vehiclePositions, setVehiclePositions] = useState<Array<{ id: number; x: number; y: number; angle: number; speed: number; color: string }>>([]);

  // Generate simulated moving vehicles across city corridors
  useEffect(() => {
    const initialVehicles = Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      x: 15 + Math.random() * 70,
      y: 20 + Math.random() * 60,
      angle: Math.random() * 360,
      speed: 0.15 + Math.random() * 0.25,
      color: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#a855f7' : '#10b981',
    }));
    setVehiclePositions(initialVehicles);

    const interval = setInterval(() => {
      setVehiclePositions((prev) =>
        prev.map((v) => {
          let nextX = v.x + Math.cos((v.angle * Math.PI) / 180) * v.speed;
          let nextY = v.y + Math.sin((v.angle * Math.PI) / 180) * v.speed;
          let nextAngle = v.angle;

          if (nextX < 10 || nextX > 88) {
            nextAngle = 180 - nextAngle;
            nextX = Math.max(10, Math.min(88, nextX));
          }
          if (nextY < 15 || nextY > 85) {
            nextAngle = -nextAngle;
            nextY = Math.max(15, Math.min(85, nextY));
          }

          if (Math.random() < 0.05) {
            nextAngle += (Math.random() - 0.5) * 40;
          }

          return { ...v, x: nextX, y: nextY, angle: nextAngle };
        })
      );
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // Map coordinate conversion to percentage on canvas
  // Bounds for Delhi NCR: Lat 28.48 - 28.72, Lng 77.02 - 77.34
  const mapCoordsToPercent = (lat: number, lng: number) => {
    const minLat = 28.48;
    const maxLat = 28.72;
    const minLng = 77.02;
    const maxLng = 77.35;

    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = 100 - ((lat - minLat) / (maxLat - minLat)) * 100;

    return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
  };

  const handleZoneClick = (zone: RideZone) => {
    if (activeZone?.id === zone.id) {
      setActiveZone(null);
      onSelectZone?.(null);
    } else {
      setActiveZone(zone);
      setActiveStation(null);
      onSelectZone?.(zone);
    }
  };

  return (
    <div id="mobility-map-container" className="relative w-full overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900 shadow-xl">
      {/* Map Header / Layer Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-2.5 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Navigation className="h-4 w-4 text-purple-400" />
          <span className="text-sm font-semibold text-slate-200">Mobility Demand Heatmap</span>
          <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-[11px] font-medium text-purple-300">
            Delhi NCR Urban Grid
          </span>
        </div>

        {/* Layer Toggles */}
        <div className="flex items-center gap-2 text-xs">
          <button
            id="toggle-heatmap-btn"
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all ${
              showHeatmap
                ? 'bg-purple-600/30 text-purple-200 ring-1 ring-purple-500/50'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>Demand Glow</span>
          </button>
          <button
            id="toggle-stations-btn"
            onClick={() => setShowStations(!showStations)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all ${
              showStations
                ? 'bg-cyan-600/30 text-cyan-200 ring-1 ring-cyan-500/50'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Bike Docks</span>
          </button>
          <button
            id="toggle-vehicles-btn"
            onClick={() => setShowVehicles(!showVehicles)}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all ${
              showVehicles
                ? 'bg-emerald-600/30 text-emerald-200 ring-1 ring-emerald-500/50'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Active Fleet</span>
          </button>
        </div>
      </div>

      {/* Interactive Map Canvas Container */}
      <div className="relative h-80 w-full select-none overflow-hidden bg-[#161d2b] md:h-96">
        {/* Realistic Stylized SVG Cartographic Background matching screenshot */}
        <svg className="absolute inset-0 h-full w-full opacity-70" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(51, 65, 85, 0.25)" strokeWidth="1" />
            </pattern>
            {/* Heatmap Gradients */}
            <radialGradient id="heat-high" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#ec4899" stopOpacity="0.5" />
              <stop offset="80%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heat-med" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background Grid */}
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Major Urban River / Waterway (Yamuna River curve) */}
          <path
            d="M 68 0 Q 72 25, 70 45 T 75 75 T 82 100"
            fill="none"
            stroke="#1e3a8a"
            strokeWidth="14"
            strokeLinecap="round"
            className="opacity-50"
          />
          <path
            d="M 68 0 Q 72 25, 70 45 T 75 75 T 82 100"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="4"
            strokeLinecap="round"
            className="opacity-40"
          />

          {/* Primary Arterial Road Networks & Ring Roads */}
          <path d="M 0 50 Q 30 45, 52 48 T 100 52" fill="none" stroke="#334155" strokeWidth="5" />
          <path d="M 52 0 Q 50 30, 52 50 T 54 100" fill="none" stroke="#334155" strokeWidth="5" />
          {/* Inner & Outer Ring Road loops */}
          <ellipse cx="52" cy="48" rx="22" ry="18" fill="none" stroke="#475569" strokeWidth="3.5" strokeDasharray="6 4" />
          <ellipse cx="52" cy="48" rx="38" ry="32" fill="none" stroke="#334155" strokeWidth="2.5" />

          {/* Connector Highways */}
          <path d="M 15 25 L 52 48 L 88 78" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-40" />
          <path d="M 52 48 L 78 20" fill="none" stroke="#c084fc" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-40" />
          <path d="M 18 80 L 52 48 L 85 45" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-40" />
        </svg>

        {/* Heatmap Layer Overlays */}
        {showHeatmap && (
          <div className="pointer-events-none absolute inset-0">
            {RIDE_ZONES.map((zone) => {
              const { x, y } = mapCoordsToPercent(zone.lat, zone.lng);
              const radius = zone.demandScore > 85 ? 120 : zone.demandScore > 75 ? 90 : 65;
              return (
                <div
                  key={`heat-${zone.id}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    width: `${radius * 1.6}px`,
                    height: `${radius * 1.6}px`,
                    background:
                      zone.demandScore > 85
                        ? 'radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(236,72,153,0.25) 45%, rgba(59,130,246,0.1) 70%, transparent 100%)'
                        : 'radial-gradient(circle, rgba(6,182,212,0.35) 0%, rgba(59,130,246,0.2) 50%, transparent 100%)',
                    filter: 'blur(10px)',
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Animated Moving Vehicles / Cabs */}
        {showVehicles && (
          <div className="pointer-events-none absolute inset-0">
            {vehiclePositions.map((veh) => (
              <div
                key={`veh-${veh.id}`}
                className="absolute flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-100 ease-linear"
                style={{
                  left: `${veh.x}%`,
                  top: `${veh.y}%`,
                  backgroundColor: veh.color,
                  boxShadow: `0 0 8px ${veh.color}`,
                }}
              >
                <div className="h-1 w-1 rounded-full bg-white animate-ping" />
              </div>
            ))}
          </div>
        )}

        {/* Bike Docking Stations Markers */}
        {showStations &&
          BIKE_STATIONS.map((station) => {
            const { x, y } = mapCoordsToPercent(station.lat, station.lng);
            return (
              <button
                key={`station-${station.id}`}
                id={`bike-station-marker-${station.id}`}
                onClick={() => {
                  setActiveStation(station);
                  setActiveZone(null);
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 transform transition-all duration-200 hover:scale-125 focus:outline-none"
                style={{ left: `${x}%`, top: `${y}%` }}
                title={`${station.name} (${station.availableBikes} bikes)`}
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full border border-cyan-300 bg-cyan-600/90 text-[10px] font-bold text-white shadow-md shadow-cyan-900/50 group-hover:bg-cyan-400">
                  🚲
                </div>
              </button>
            );
          })}

        {/* Ride Hailing Zone Hotspot Pins & Labels matching Image 3 */}
        {RIDE_ZONES.map((zone) => {
          const { x, y } = mapCoordsToPercent(zone.lat, zone.lng);
          const isSelected = activeZone?.id === zone.id || selectedZoneId === zone.id;

          return (
            <div
              key={`zone-pin-${zone.id}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 transform cursor-pointer"
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={() => handleZoneClick(zone)}
            >
              {/* Hotspot Ring Animation */}
              <div
                className={`relative flex items-center justify-center rounded-full transition-all duration-300 ${
                  isSelected
                    ? 'h-8 w-8 bg-purple-500 text-white ring-4 ring-purple-400/60 shadow-lg shadow-purple-500/50'
                    : 'h-6 w-6 bg-slate-800/90 text-purple-300 ring-2 ring-purple-500/50 hover:bg-purple-600 hover:text-white'
                }`}
              >
                <div className="text-[10px] font-extrabold">{zone.totalTrips}</div>
                {zone.demandScore > 85 && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink-500"></span>
                  </span>
                )}
              </div>

              {/* Geographic Name Label */}
              <div
                className={`mt-1 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm transition-colors ${
                  isSelected
                    ? 'bg-purple-900/95 text-white border border-purple-400'
                    : 'bg-slate-950/80 text-slate-300 border border-slate-800'
                }`}
              >
                {zone.name.split('/')[0].trim()}
              </div>
            </div>
          );
        })}

        {/* Selected Zone or Station Interactive Popover */}
        {(activeZone || activeStation) && (
          <div className="absolute top-4 left-4 z-20 max-w-xs rounded-xl border border-slate-700 bg-slate-950/95 p-3.5 shadow-2xl backdrop-blur-md transition-all">
            {activeZone && (
              <div className="space-y-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="font-heading text-sm font-bold text-purple-300">{activeZone.name}</div>
                  <button
                    onClick={() => setActiveZone(null)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded bg-slate-900/80 p-1.5 border border-slate-800">
                    <div className="text-slate-400">Total Rides</div>
                    <div className="text-base font-bold text-white">{activeZone.totalTrips}</div>
                  </div>
                  <div className="rounded bg-slate-900/80 p-1.5 border border-slate-800">
                    <div className="text-slate-400">Demand Index</div>
                    <div className="text-base font-bold text-purple-400">{activeZone.demandScore}%</div>
                  </div>
                  <div className="rounded bg-slate-900/80 p-1.5 border border-slate-800">
                    <div className="text-slate-400">Avg Wait Time</div>
                    <div className="text-base font-bold text-emerald-400">{activeZone.avgWaitMinutes} min</div>
                  </div>
                  <div className="rounded bg-slate-900/80 p-1.5 border border-slate-800">
                    <div className="text-slate-400">Avg Fare</div>
                    <div className="text-base font-bold text-cyan-400">₹{activeZone.avgFare}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                  <span>Active Drivers: <strong className="text-white">{activeZone.activeDrivers}</strong></span>
                  <span>Cancellations: <strong className="text-rose-400">{activeZone.cancelledTrips}</strong></span>
                </div>
              </div>
            )}

            {activeStation && (
              <div className="space-y-2">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="font-heading text-sm font-bold text-cyan-300">🚲 {activeStation.name}</div>
                  <button
                    onClick={() => setActiveStation(null)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded bg-slate-900/80 p-1.5 border border-slate-800">
                    <div className="text-slate-400">Available Bikes</div>
                    <div className="text-base font-bold text-cyan-400">{activeStation.availableBikes} / {activeStation.capacity}</div>
                  </div>
                  <div className="rounded bg-slate-900/80 p-1.5 border border-slate-800">
                    <div className="text-slate-400">Total Pickups</div>
                    <div className="text-base font-bold text-white">{activeStation.totalTrips.toLocaleString()}</div>
                  </div>
                </div>
                <div className="text-[11px] text-slate-400">
                  Station ID: <span className="font-mono text-cyan-300">#{activeStation.id}</span> • Sector: {activeStation.zone}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Map Legend Footer */}
        <div className="absolute right-3 bottom-3 z-10 flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/90 px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
            <span>High Demand Zone</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
            <span>Bike Dock</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Active Cab</span>
          </div>
        </div>
      </div>
    </div>
  );
};

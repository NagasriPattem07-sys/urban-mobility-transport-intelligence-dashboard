import React, { useState } from 'react';
import { RideTripRecord, TimePeriod, WeatherType, TrafficLevel, TripStatus } from '../types';
import { RIDE_ZONES } from '../data/mockData';
import { PlusCircle, Car, Bike, Sparkles, Check, X } from 'lucide-react';

interface InsertTripModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTrip: (newTrip: RideTripRecord) => void;
}

export const InsertTripModal: React.FC<InsertTripModalProps> = ({
  isOpen,
  onClose,
  onAddTrip,
}) => {
  const [pickupZone, setPickupZone] = useState(RIDE_ZONES[0].name);
  const [dropoffZone, setDropoffZone] = useState(RIDE_ZONES[2].name);
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('Evening');
  const [startHour, setStartHour] = useState(18);
  const [trafficLevel, setTrafficLevel] = useState<TrafficLevel>('Medium');
  const [weather, setWeather] = useState<WeatherType>('Clear');
  const [status, setStatus] = useState<TripStatus>('Completed');
  const [distanceKm, setDistanceKm] = useState(14.5);
  const [fare, setFare] = useState(380);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isPeak = (startHour >= 8 && startHour <= 10) || (startHour >= 17 && startHour <= 20);
    const travelTime = Number((distanceKm * 2.2 + (trafficLevel === 'High' ? 18 : 8)).toFixed(1));
    const waitTime = Number((4 + (trafficLevel === 'High' ? 6 : 3) + (weather === 'Rain' ? 3 : 0)).toFixed(1));

    const newTrip: RideTripRecord = {
      tripId: `TRIP-${Math.floor(2000 + Math.random() * 8000)}`,
      timestamp: `2026-08-25 ${String(startHour).padStart(2, '0')}:15`,
      startHour,
      timePeriod,
      status,
      isPeakHour: isPeak,
      trafficLevel,
      weather,
      fare: Number(fare),
      distanceKm: Number(distanceKm),
      travelTimeMin: travelTime,
      waitTimeMin: waitTime,
      pickupZone,
      dropoffZone,
    };

    onAddTrip(newTrip);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-emerald-500/20 p-2 text-emerald-400">
              <PlusCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                Log New Mobility Trip Record
              </h3>
              <p className="text-xs text-slate-400">
                Insert a telemetry record into the urban intelligence database
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          {/* Pickup and Dropoff Zones */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Pickup Zone</label>
              <select
                value={pickupZone}
                onChange={(e) => setPickupZone(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              >
                {RIDE_ZONES.map((z) => (
                  <option key={`p-${z.id}`} value={z.name}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Dropoff Zone</label>
              <select
                value={dropoffZone}
                onChange={(e) => setDropoffZone(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              >
                {RIDE_ZONES.map((z) => (
                  <option key={`d-${z.id}`} value={z.name}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Time Period & Hour */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Time Period</label>
              <select
                value={timePeriod}
                onChange={(e) => setTimePeriod(e.target.value as TimePeriod)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              >
                <option value="Morning">Morning (05:00 - 11:59)</option>
                <option value="Afternoon">Afternoon (12:00 - 16:59)</option>
                <option value="Evening">Evening (17:00 - 20:59)</option>
                <option value="Night">Night (21:00 - 04:59)</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Hour of Day (0-23)</label>
              <input
                type="number"
                min="0"
                max="23"
                value={startHour}
                onChange={(e) => setStartHour(parseInt(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Traffic, Weather, Status */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Traffic Level</label>
              <select
                value={trafficLevel}
                onChange={(e) => setTrafficLevel(e.target.value as TrafficLevel)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Weather</label>
              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value as WeatherType)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              >
                <option value="Clear">Clear</option>
                <option value="Cloudy">Cloudy</option>
                <option value="Fog">Fog</option>
                <option value="Rain">Rain</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Trip Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TripStatus)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              >
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Distance & Fare */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Distance (km)</label>
              <input
                type="number"
                step="0.1"
                value={distanceKm}
                onChange={(e) => setDistanceKm(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-slate-300">Fare (₹)</label>
              <input
                type="number"
                step="1"
                value={fare}
                onChange={(e) => setFare(parseFloat(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-slate-200 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-emerald-500 active:scale-95"
            >
              <Check className="h-4 w-4" />
              <span>Insert & Update Dashboard</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

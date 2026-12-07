export type TimePeriod = 'Morning' | 'Afternoon' | 'Evening' | 'Night';
export type WeatherType = 'Clear' | 'Cloudy' | 'Fog' | 'Rain';
export type TrafficLevel = 'Low' | 'Medium' | 'High';
export type TripStatus = 'Completed' | 'Cancelled';
export type TripRouteCategory = 'One Way' | 'Round Trip';
export type PassholderType = 'Monthly Pass' | 'Walk-up' | 'Flex Pass';
export type MobilityMode = 'all' | 'cycling' | 'ridehailing' | 'unified' | 'data' | 'queries' | 'insert';

export interface BikeStation {
  id: number;
  name: string;
  lat: number;
  lng: number;
  totalTrips: number;
  availableBikes: number;
  capacity: number;
  zone: string;
}

export interface RideZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  demandScore: number; // 0-100
  activeDrivers: number;
  avgWaitMinutes: number;
  totalTrips: number;
  cancelledTrips: number;
  avgFare: number;
}

export interface RideTripRecord {
  tripId: string;
  timestamp: string;
  startHour: number;
  timePeriod: TimePeriod;
  status: TripStatus;
  isPeakHour: boolean;
  trafficLevel: TrafficLevel;
  weather: WeatherType;
  fare: number;
  distanceKm: number;
  travelTimeMin: number;
  waitTimeMin: number;
  pickupZone: string;
  dropoffZone: string;
  driverRating?: number;
}

export interface BikeTripRecord {
  tripId: string;
  startHour: number;
  timePeriod: TimePeriod;
  durationMin: number;
  routeCategory: TripRouteCategory;
  passholderType: PassholderType;
  startStationId: number;
  startStationName: string;
  endStationId: number;
  bikeId: number;
}

export interface HourlyDemand {
  hour: number;
  label: string;
  bikeTrips: number;
  rideTrips: number;
}

export interface CancelledTrafficWeatherData {
  trafficLevel: TrafficLevel;
  Clear: number;
  Cloudy: number;
  Fog: number;
  Rain: number;
  total: number;
}

export interface FilterState {
  timePeriod: TimePeriod | 'All';
  weather: WeatherType | 'All';
  trafficLevel: TrafficLevel | 'All';
  tripStatus: TripStatus | 'All';
  routeCategory: TripRouteCategory | 'All';
  passholderType: PassholderType | 'All';
  peakHourOnly: boolean | null; // null = all, true = peak only, false = non-peak only
  searchQuery: string;
  selectedHour: number | null; // null = all hours, 0-23
}

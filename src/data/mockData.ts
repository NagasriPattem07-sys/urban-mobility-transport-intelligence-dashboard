import {
  BikeStation,
  RideZone,
  RideTripRecord,
  BikeTripRecord,
  HourlyDemand,
  CancelledTrafficWeatherData,
  WeatherType,
  TrafficLevel
} from '../types';

export const INITIAL_HOURLY_DEMAND: HourlyDemand[] = [
  { hour: 0, label: '00:00', bikeTrips: 280, rideTrips: 34 },
  { hour: 1, label: '01:00', bikeTrips: 200, rideTrips: 26 },
  { hour: 2, label: '02:00', bikeTrips: 130, rideTrips: 18 },
  { hour: 3, label: '03:00', bikeTrips: 80, rideTrips: 12 },
  { hour: 4, label: '04:00', bikeTrips: 50, rideTrips: 15 },
  { hour: 5, label: '05:00', bikeTrips: 65, rideTrips: 24 },
  { hour: 6, label: '06:00', bikeTrips: 210, rideTrips: 38 },
  { hour: 7, label: '07:00', bikeTrips: 490, rideTrips: 52 },
  { hour: 8, label: '08:00', bikeTrips: 920, rideTrips: 68 },
  { hour: 9, label: '09:00', bikeTrips: 810, rideTrips: 59 },
  { hour: 10, label: '10:00', bikeTrips: 800, rideTrips: 44 },
  { hour: 11, label: '11:00', bikeTrips: 1150, rideTrips: 36 },
  { hour: 12, label: '12:00', bikeTrips: 1580, rideTrips: 42 },
  { hour: 13, label: '13:00', bikeTrips: 1520, rideTrips: 40 },
  { hour: 14, label: '14:00', bikeTrips: 1320, rideTrips: 32 },
  { hour: 15, label: '15:00', bikeTrips: 1210, rideTrips: 38 },
  { hour: 16, label: '16:00', bikeTrips: 1450, rideTrips: 48 },
  { hour: 17, label: '17:00', bikeTrips: 1720, rideTrips: 72 },
  { hour: 18, label: '18:00', bikeTrips: 1640, rideTrips: 65 },
  { hour: 19, label: '19:00', bikeTrips: 1420, rideTrips: 54 },
  { hour: 20, label: '20:00', bikeTrips: 980, rideTrips: 46 },
  { hour: 21, label: '21:00', bikeTrips: 810, rideTrips: 42 },
  { hour: 22, label: '22:00', bikeTrips: 680, rideTrips: 38 },
  { hour: 23, label: '23:00', bikeTrips: 420, rideTrips: 30 },
];

export const BIKE_STATIONS: BikeStation[] = [
  { id: 3005, name: 'Downtown Central Station', lat: 28.6315, lng: 77.2167, totalTrips: 2250, availableBikes: 24, capacity: 40, zone: 'Central' },
  { id: 3006, name: 'Metro Link Terminal Hub', lat: 28.6425, lng: 77.2212, totalTrips: 2180, availableBikes: 18, capacity: 35, zone: 'Central' },
  { id: 3014, name: 'Tech Park South Gateway', lat: 28.5494, lng: 77.2001, totalTrips: 1980, availableBikes: 32, capacity: 50, zone: 'South' },
  { id: 3022, name: 'Riverfront Boulevard & Park', lat: 28.6139, lng: 77.2490, totalTrips: 1750, availableBikes: 15, capacity: 30, zone: 'East' },
  { id: 3048, name: 'University North Campus Gate', lat: 28.6888, lng: 77.2114, totalTrips: 1520, availableBikes: 28, capacity: 45, zone: 'North' },
  { id: 3064, name: 'Civic Centre & Market Lane', lat: 28.6270, lng: 77.2310, totalTrips: 1320, availableBikes: 12, capacity: 25, zone: 'Central' },
  { id: 3080, name: 'Medical District Hospital Walk', lat: 28.5672, lng: 77.2100, totalTrips: 1120, availableBikes: 9, capacity: 20, zone: 'South' },
  { id: 3105, name: 'Financial Towers Plaza', lat: 28.5020, lng: 77.0850, totalTrips: 940, availableBikes: 21, capacity: 35, zone: 'West' },
  { id: 3120, name: 'Greenway Residential Cross', lat: 28.5910, lng: 77.1650, totalTrips: 820, availableBikes: 14, capacity: 25, zone: 'West' },
  { id: 3150, name: 'Sports Complex Arena', lat: 28.5720, lng: 77.2340, totalTrips: 710, availableBikes: 16, capacity: 30, zone: 'South' },
  { id: 3200, name: 'Artisan Square & Gallery', lat: 28.6180, lng: 77.2190, totalTrips: 620, availableBikes: 11, capacity: 20, zone: 'Central' },
  { id: 3300, name: 'Harbor Point Promenade', lat: 28.6350, lng: 77.2650, totalTrips: 480, availableBikes: 8, capacity: 15, zone: 'East' },
  { id: 3450, name: 'Sunset Ridge Trailhead', lat: 28.5150, lng: 77.1850, totalTrips: 340, availableBikes: 6, capacity: 15, zone: 'South' },
  { id: 3600, name: 'Eastside Village Market', lat: 28.6250, lng: 77.2950, totalTrips: 260, availableBikes: 10, capacity: 20, zone: 'East' },
  { id: 4100, name: 'Outer Ring Botanical Gardens', lat: 28.7120, lng: 77.1680, totalTrips: 110, availableBikes: 7, capacity: 15, zone: 'North' },
];

export const RIDE_ZONES: RideZone[] = [
  { id: 'z1', name: 'New Delhi / Connaught Place', lat: 28.6304, lng: 77.2177, demandScore: 95, activeDrivers: 42, avgWaitMinutes: 5.2, totalTrips: 112, cancelledTrips: 4, avgFare: 420.50 },
  { id: 'z2', name: 'Civil Lines / North Delhi', lat: 28.6814, lng: 77.2227, demandScore: 78, activeDrivers: 24, avgWaitMinutes: 7.8, totalTrips: 58, cancelledTrips: 3, avgFare: 365.20 },
  { id: 'z3', name: 'Hauz Khas / South Delhi', lat: 28.5494, lng: 77.2001, demandScore: 88, activeDrivers: 38, avgWaitMinutes: 6.4, totalTrips: 84, cancelledTrips: 4, avgFare: 415.80 },
  { id: 'z4', name: 'Defence Colony', lat: 28.5724, lng: 77.2340, demandScore: 82, activeDrivers: 29, avgWaitMinutes: 7.1, totalTrips: 64, cancelledTrips: 3, avgFare: 388.40 },
  { id: 'z5', name: 'Vasant Vihar', lat: 28.5580, lng: 77.1585, demandScore: 74, activeDrivers: 22, avgWaitMinutes: 8.9, totalTrips: 46, cancelledTrips: 2, avgFare: 440.00 },
  { id: 'z6', name: 'Dwarka / Sector 21', lat: 28.5921, lng: 77.0460, demandScore: 70, activeDrivers: 19, avgWaitMinutes: 11.2, totalTrips: 39, cancelledTrips: 3, avgFare: 485.60 },
  { id: 'z7', name: 'Preet Vihar / East Delhi', lat: 28.6385, lng: 77.2942, demandScore: 68, activeDrivers: 18, avgWaitMinutes: 9.4, totalTrips: 35, cancelledTrips: 2, avgFare: 320.10 },
  { id: 'z8', name: 'Noida Sector 18 Corridor', lat: 28.5700, lng: 77.3200, demandScore: 86, activeDrivers: 35, avgWaitMinutes: 6.8, totalTrips: 42, cancelledTrips: 3, avgFare: 395.00 },
  { id: 'z9', name: 'Delhi Cantonment', lat: 28.5940, lng: 77.1350, demandScore: 54, activeDrivers: 14, avgWaitMinutes: 12.5, totalTrips: 20, cancelledTrips: 3, avgFare: 310.50 },
];

export const CANCELLED_BY_TRAFFIC_WEATHER: CancelledTrafficWeatherData[] = [
  { trafficLevel: 'Medium', Clear: 10, Cloudy: 1, Fog: 1, Rain: 2, total: 14 },
  { trafficLevel: 'Low', Clear: 2, Cloudy: 3, Fog: 1, Rain: 1, total: 7 },
  { trafficLevel: 'High', Clear: 4, Cloudy: 1, Fog: 0, Rain: 1, total: 6 },
];

// Generate 500 realistic Ride Trip records
export function generateSampleRideTrips(): RideTripRecord[] {
  const records: RideTripRecord[] = [];
  const weathers: WeatherType[] = ['Clear', 'Cloudy', 'Fog', 'Rain'];
  const traffics: TrafficLevel[] = ['Low', 'Medium', 'High'];
  const zones = RIDE_ZONES.map(z => z.name);

  // Time periods distribution: Night: 185, Morning: 128, Afternoon: 98, Evening: 96 (Total = 500)
  const periodCounts = {
    Night: 185,
    Morning: 128,
    Afternoon: 98,
    Evening: 96,
  };

  let tripCount = 0;
  let cancelledCount = 0;

  // We need exactly 27 cancelled trips matching the screenshot breakdown:
  // Medium Traffic: 10 Clear, 1 Cloudy, 1 Fog, 2 Rain (14)
  // Low Traffic: 2 Clear, 3 Cloudy, 1 Fog, 1 Rain (7)
  // High Traffic: 4 Clear, 1 Cloudy, 0 Fog, 1 Rain (6)
  // Peak period: 9 Yes, 18 No.
  const cancellationsTarget = [
    { traffic: 'Medium' as TrafficLevel, weather: 'Clear' as WeatherType, count: 10, peakCount: 3 },
    { traffic: 'Medium' as TrafficLevel, weather: 'Cloudy' as WeatherType, count: 1, peakCount: 0 },
    { traffic: 'Medium' as TrafficLevel, weather: 'Fog' as WeatherType, count: 1, peakCount: 0 },
    { traffic: 'Medium' as TrafficLevel, weather: 'Rain' as WeatherType, count: 2, peakCount: 1 },

    { traffic: 'Low' as TrafficLevel, weather: 'Clear' as WeatherType, count: 2, peakCount: 0 },
    { traffic: 'Low' as TrafficLevel, weather: 'Cloudy' as WeatherType, count: 3, peakCount: 1 },
    { traffic: 'Low' as TrafficLevel, weather: 'Fog' as WeatherType, count: 1, peakCount: 0 },
    { traffic: 'Low' as TrafficLevel, weather: 'Rain' as WeatherType, count: 1, peakCount: 1 },

    { traffic: 'High' as TrafficLevel, weather: 'Clear' as WeatherType, count: 4, peakCount: 2 },
    { traffic: 'High' as TrafficLevel, weather: 'Cloudy' as WeatherType, count: 1, peakCount: 1 },
    { traffic: 'High' as TrafficLevel, weather: 'Rain' as WeatherType, count: 1, peakCount: 0 },
  ];

  const assignedCancellations: Array<{ traffic: TrafficLevel; weather: WeatherType; isPeak: boolean }> = [];
  cancellationsTarget.forEach(item => {
    for (let i = 0; i < item.count; i++) {
      assignedCancellations.push({
        traffic: item.traffic,
        weather: item.weather,
        isPeak: i < item.peakCount,
      });
    }
  });

  (Object.keys(periodCounts) as Array<keyof typeof periodCounts>).forEach(period => {
    const count = periodCounts[period];
    for (let i = 0; i < count; i++) {
      tripCount++;
      let startHour = 0;
      if (period === 'Night') {
        startHour = [21, 22, 23, 0, 1, 2, 3, 4][i % 8];
      } else if (period === 'Morning') {
        startHour = [5, 6, 7, 8, 9, 10, 11][i % 7];
      } else if (period === 'Afternoon') {
        startHour = [12, 13, 14, 15, 16][i % 5];
      } else {
        startHour = [17, 18, 19, 20][i % 4];
      }

      const isPeakHour = (startHour >= 8 && startHour <= 10) || (startHour >= 17 && startHour <= 20);
      
      let isCancelled = false;
      let weather: WeatherType = weathers[i % weathers.length];
      let traffic: TrafficLevel = isPeakHour ? 'High' : traffics[i % traffics.length];

      // Assign exact cancellations
      if (assignedCancellations.length > 0 && (i % 18 === 0 || cancelledCount < 27) && cancelledCount < 27) {
        const cancelSpec = assignedCancellations.pop()!;
        isCancelled = true;
        cancelledCount++;
        weather = cancelSpec.weather;
        traffic = cancelSpec.traffic;
      }

      const pZone = zones[i % zones.length];
      const dZone = zones[(i + 3) % zones.length];
      const dist = Number((8 + (i % 25) * 0.85 + (isPeakHour ? 2.5 : 0)).toFixed(2));
      const fare = Number((120 + dist * 14.8 + (traffic === 'High' ? 65 : traffic === 'Medium' ? 30 : 0) + (isCancelled ? 0 : 25)).toFixed(2));
      const travelTime = Number((dist * 2.2 + (traffic === 'High' ? 18 : traffic === 'Medium' ? 8 : 2)).toFixed(2));
      const waitTime = Number((3.5 + (traffic === 'High' ? 7.2 : traffic === 'Medium' ? 4.8 : 2.1) + (weather === 'Rain' ? 3.0 : 0)).toFixed(2));

      records.push({
        tripId: `TRIP-${1000 + tripCount}`,
        timestamp: `2026-08-25 ${String(startHour).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}`,
        startHour,
        timePeriod: period,
        status: isCancelled ? 'Cancelled' : 'Completed',
        isPeakHour,
        trafficLevel: traffic,
        weather,
        fare,
        distanceKm: dist,
        travelTimeMin: travelTime,
        waitTimeMin: waitTime,
        pickupZone: pZone,
        dropoffZone: dZone,
        driverRating: isCancelled ? undefined : Number((4.2 + (i % 9) * 0.1).toFixed(1)),
      });
    }
  });

  return records;
}

// Generate realistic Bike Trip records summary
export function generateSampleBikeTrips(): BikeTripRecord[] {
  const records: BikeTripRecord[] = [];
  const stations = BIKE_STATIONS;
  const passTypes: Array<{ type: 'Monthly Pass' | 'Walk-up' | 'Flex Pass'; weight: number }> = [
    { type: 'Monthly Pass', weight: 61 },
    { type: 'Walk-up', weight: 31 },
    { type: 'Flex Pass', weight: 8 },
  ];

  for (let i = 0; i < 200; i++) {
    const rand = (i * 13) % 100;
    let pType: 'Monthly Pass' | 'Walk-up' | 'Flex Pass' = 'Monthly Pass';
    if (rand > 69) pType = 'Walk-up';
    else if (rand > 61) pType = 'Flex Pass';

    const isRoundTrip = (i % 10) === 0;
    const startSt = stations[i % stations.length];
    const endSt = isRoundTrip ? startSt : stations[(i + 2) % stations.length];
    const startHour = (i * 3) % 24;
    
    let timePeriod: 'Morning' | 'Afternoon' | 'Evening' | 'Night' = 'Night';
    if (startHour >= 5 && startHour < 12) timePeriod = 'Morning';
    else if (startHour >= 12 && startHour < 17) timePeriod = 'Afternoon';
    else if (startHour >= 17 && startHour < 21) timePeriod = 'Evening';

    records.push({
      tripId: `BIKE-${8000 + i}`,
      startHour,
      timePeriod,
      durationMin: Number((12 + (i % 28) * 0.9).toFixed(1)),
      routeCategory: isRoundTrip ? 'Round Trip' : 'One Way',
      passholderType: pType,
      startStationId: startSt.id,
      startStationName: startSt.name,
      endStationId: endSt.id,
      bikeId: 100 + (i % 761),
    });
  }

  return records;
}

import type {
  AqiCategory,
  ForecastPoint,
  GuwahatiAirQualityPayload,
  GuwahatiHotspot,
  HealthProfileId,
  OpenAQLocationRecord,
  PersonalizedTip,
  RouteComparison,
} from '../types/airwise';

export const HEALTH_PROFILES: Array<{
  id: HealthProfileId;
  label: string;
  shortDesc: string;
}> = [
  { id: 'normal', label: 'Normal', shortDesc: 'General adult commuter' },
  { id: 'kid', label: 'Kid', shortDesc: 'Developing lungs, school age' },
  { id: 'asthma', label: 'Asthma', shortDesc: 'Airway & respiratory sensitive' },
  { id: 'elderly', label: 'Elderly', shortDesc: '60+ cardiac & lung care' },
  { id: 'athlete', label: 'Athlete', shortDesc: 'High-ventilation outdoor training' },
];

export const GUWAHATI_HOTSPOTS: GuwahatiHotspot[] = [
  {
    id: 'pan-bazaar',
    name: 'Pan Bazaar',
    locality: 'Central Commercial Core',
    aqi: 212,
    status: 'Very Poor',
    tone: 'red',
    pm25: 146,
    pm10: 214,
    o3: 41,
    no2: 78,
    dominantSource: 'Evening bus corridor & market congestion',
    openAqLocationId: 1094201,
    coordinates: { latitude: 26.1869, longitude: 91.7446 },
    mapPos: { x: 356, y: 184 },
    windNote: 'Riverbank calm traps street exhaust',
  },
  {
    id: 'fancy-bazaar',
    name: 'Fancy Bazaar',
    locality: 'AT Road Wholesale Hub',
    aqi: 189,
    status: 'Poor',
    tone: 'orange',
    pm25: 127,
    pm10: 192,
    o3: 39,
    no2: 69,
    dominantSource: 'Freight loading & dense two-wheeler traffic',
    openAqLocationId: 1094202,
    coordinates: { latitude: 26.1835, longitude: 91.7372 },
    mapPos: { x: 278, y: 205 },
    windNote: 'Low dispersion in narrow lanes',
  },
  {
    id: 'beltola',
    name: 'Beltola',
    locality: 'South-East Residential & Bazaar',
    aqi: 168,
    status: 'Poor',
    tone: 'orange',
    pm25: 112,
    pm10: 164,
    o3: 48,
    no2: 58,
    dominantSource: 'Construction road dust & arterial spill',
    openAqLocationId: 1094203,
    coordinates: { latitude: 26.1292, longitude: 91.8011 },
    mapPos: { x: 528, y: 344 },
    windNote: 'Foothill inversion builds after 6 PM',
  },
  {
    id: 'khanapara',
    name: 'Khanapara',
    locality: 'NH-27 Highway Gateway',
    aqi: 145,
    status: 'Poor',
    tone: 'orange',
    pm25: 94,
    pm10: 152,
    o3: 51,
    no2: 64,
    dominantSource: 'Interstate highway diesel & resuspended dust',
    openAqLocationId: 1094204,
    coordinates: { latitude: 26.1219, longitude: 91.8235 },
    mapPos: { x: 646, y: 368 },
    windNote: 'Cross-breeze from Meghalaya hills',
  },
  {
    id: 'dispur',
    name: 'Dispur',
    locality: 'Secretariat & GS Road Corridor',
    aqi: 121,
    status: 'Poor',
    tone: 'orange',
    pm25: 79,
    pm10: 136,
    o3: 49,
    no2: 54,
    dominantSource: 'Commuter traffic along GS Road',
    openAqLocationId: 1094205,
    coordinates: { latitude: 26.1433, longitude: 91.7898 },
    mapPos: { x: 472, y: 274 },
    windNote: 'Moderate open-avenue mixing',
  },
  {
    id: 'jalukbari',
    name: 'Jalukbari',
    locality: 'West Riverfront & University Zone',
    aqi: 98,
    status: 'Moderate',
    tone: 'yellow',
    pm25: 61,
    pm10: 108,
    o3: 52,
    no2: 39,
    dominantSource: 'Bridge approach traffic, eased by river breeze',
    openAqLocationId: 1094206,
    coordinates: { latitude: 26.1536, longitude: 91.6624 },
    mapPos: { x: 132, y: 238 },
    windNote: 'Brahmaputra channel clears haze faster',
  },
];

export const FORECAST_24H: ForecastPoint[] = [
  { hourLabel: '18:00', isoTime: '18:00', aqi: 187, pm25: 124, tempC: 21, dispersionNote: 'Evening traffic peak & cooling air' },
  { hourLabel: '20:00', isoTime: '20:00', aqi: 198, pm25: 134, tempC: 19, dispersionNote: 'Boundary layer inversion traps smoke' },
  { hourLabel: '22:00', isoTime: '22:00', aqi: 204, pm25: 140, tempC: 18, dispersionNote: 'Night calm across central Guwahati' },
  { hourLabel: '00:00', isoTime: '00:00', aqi: 192, pm25: 129, tempC: 17, dispersionNote: 'Traffic eases, mist lingers near river' },
  { hourLabel: '02:00', isoTime: '02:00', aqi: 179, pm25: 118, tempC: 16, dispersionNote: 'Slow settling of coarse road dust' },
  { hourLabel: '04:00', isoTime: '04:00', aqi: 171, pm25: 111, tempC: 15, dispersionNote: 'Pre-dawn mist keeps PM2.5 suspended' },
  { hourLabel: '06:00', isoTime: '06:00', aqi: 164, pm25: 104, tempC: 16, dispersionNote: 'Wait until 10 AM for outdoor exercise' },
  { hourLabel: '08:00', isoTime: '08:00', aqi: 154, pm25: 96, tempC: 19, dispersionNote: 'Morning sunlight starts lifting inversion' },
  { hourLabel: '10:00', isoTime: '10:00', aqi: 132, pm25: 78, tempC: 23, dispersionNote: 'Cleaner convective mixing begins' },
  { hourLabel: '12:00', isoTime: '12:00', aqi: 114, pm25: 64, tempC: 26, dispersionNote: 'Best midday ventilation window' },
  { hourLabel: '14:00', isoTime: '14:00', aqi: 108, pm25: 59, tempC: 27, dispersionNote: 'Peak Brahmaputra breeze clears haze' },
  { hourLabel: '16:00', isoTime: '16:00', aqi: 138, pm25: 83, tempC: 25, dispersionNote: 'Afternoon school & office commute starts' },
];

export function getAqiStatus(aqi: number): AqiCategory {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Poor';
  if (aqi <= 300) return 'Very Poor';
  return 'Severe';
}

export function getOpenAqPayload(): GuwahatiAirQualityPayload {
  const nowIso = new Date().toISOString();
  const localIso = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' }).replace(' ', 'T') + '+05:30';

  const openAqResults: OpenAQLocationRecord[] = GUWAHATI_HOTSPOTS.map((spot) => ({
    id: spot.openAqLocationId,
    name: `${spot.name}, Guwahati`,
    locality: spot.locality,
    timezone: 'Asia/Kolkata',
    country: { code: 'IN', name: 'India' },
    coordinates: spot.coordinates,
    sensors: [
      {
        id: spot.openAqLocationId * 10 + 1,
        name: 'pm25 µg/m³',
        parameter: { id: 2, name: 'pm25', units: 'µg/m³', displayName: 'PM2.5' },
        latest: { value: spot.pm25, datetime: { utc: nowIso, local: localIso } },
      },
      {
        id: spot.openAqLocationId * 10 + 2,
        name: 'pm10 µg/m³',
        parameter: { id: 1, name: 'pm10', units: 'µg/m³', displayName: 'PM10' },
        latest: { value: spot.pm10, datetime: { utc: nowIso, local: localIso } },
      },
      {
        id: spot.openAqLocationId * 10 + 3,
        name: 'o3 µg/m³',
        parameter: { id: 3, name: 'o3', units: 'µg/m³', displayName: 'O₃' },
        latest: { value: spot.o3, datetime: { utc: nowIso, local: localIso } },
      },
      {
        id: spot.openAqLocationId * 10 + 4,
        name: 'no2 µg/m³',
        parameter: { id: 5, name: 'no2', units: 'µg/m³', displayName: 'NO₂' },
        latest: { value: spot.no2, datetime: { utc: nowIso, local: localIso } },
      },
    ],
  }));

  return {
    meta: {
      name: 'openaq-api-v3-compatible',
      source: 'OpenAQ v3 Telemetry Model · CPCB / Assam PCB Grid',
      schemaVersion: '3.0',
      fetchedAt: nowIso,
      city: 'Guwahati, Assam',
    },
    composite: {
      aqi: 187,
      status: 'Poor',
      pm25: 124,
      mainPollutantText: 'PM2.5 from Traffic & Dust',
      weather: {
        tempC: 21,
        condition: 'Evening Mist',
        humidity: 74,
        windSpeedKmh: 4,
        windDir: 'SE',
      },
      pollutants: [
        {
          id: 'pm25',
          label: 'PM2.5',
          value: 124,
          unit: 'µg/m³',
          safeLimit: 60,
          status: '2.1× Indian Std',
          tone: 'red',
        },
        {
          id: 'pm10',
          label: 'PM10',
          value: 178,
          unit: 'µg/m³',
          safeLimit: 100,
          status: '1.8× Indian Std',
          tone: 'orange',
        },
        {
          id: 'o3',
          label: 'O₃',
          value: 46,
          unit: 'µg/m³',
          safeLimit: 100,
          status: 'Within Safe Limit',
          tone: 'emerald',
        },
        {
          id: 'no2',
          label: 'NO₂',
          value: 62,
          unit: 'µg/m³',
          safeLimit: 80,
          status: 'Traffic Elevated',
          tone: 'yellow',
        },
      ],
    },
    hotspots: GUWAHATI_HOTSPOTS,
    openAqResults,
    forecast24h: FORECAST_24H,
  };
}

export function getInstantAdviceForProfile(
  profile: HealthProfileId,
  stationName: string,
  aqi: number
): PersonalizedTip[] {
  switch (profile) {
    case 'kid':
      return [
        {
          title: 'Move play & tuition travel indoors after 6 PM',
          detail: `At AQI ${aqi} around ${stationName}, fine PM2.5 settles at child breathing height. Keep evening play indoors with windows latched.`,
          urgency: 'Priority',
        },
        {
          title: 'Use a child-sized KF94 or N95 mask on scooters',
          detail: 'Two-wheeler commutes along GS Road and Pan Bazaar expose kids directly to tailpipe soot and road dust.',
          urgency: 'Protection',
        },
        {
          title: 'Schedule outdoor school sports between 11 AM and 3 PM',
          detail: 'Daytime sunlight lifts Guwahati’s valley haze, dropping AQI toward the 108–132 window.',
          urgency: 'Timing',
        },
      ];
    case 'asthma':
      return [
        {
          title: 'Keep rescue inhaler & spacer within reach tonight',
          detail: `AQI ${aqi} with 74% evening mist around ${stationName} can trigger bronchial tightening even on short errands.`,
          urgency: 'Priority',
        },
        {
          title: 'Wear a well-sealed N95 mask when stepping out',
          detail: 'Surgical cloth masks miss sub-2.5 micron traffic particles. Check nose-bridge seal before crossing market junctions.',
          urgency: 'Protection',
        },
        {
          title: 'Run HEPA purification or close roadside windows until 9 AM',
          detail: 'Avoid burning incense, mosquito coils, or cooking smoke indoors while outdoor dispersion stays weak overnight.',
          urgency: 'Timing',
        },
      ];
    case 'elderly':
      return [
        {
          title: 'Postpone evening & pre-dawn walks near main roads',
          detail: `In ${stationName} (AQI ${aqi}), cold evening mist traps traffic exhaust until 9 AM, increasing heart and blood-pressure strain.`,
          urgency: 'Priority',
        },
        {
          title: 'Take a warm steam inhalation & stay hydrated',
          detail: 'Dry throat irritation from PM10 dust eases with warm fluids and saline nasal rinses after returning home.',
          urgency: 'Protection',
        },
        {
          title: 'Shift gentle walks to 11:30 AM – 2:30 PM',
          detail: 'Choose tree-lined residential lanes or Brahmaputra riverfront parks away from diesel bus routes.',
          urgency: 'Timing',
        },
      ];
    case 'athlete':
      return [
        {
          title: 'Swap outdoor evening runs for indoor conditioning',
          detail: `Deep breathing during tempo runs at AQI ${aqi} multiplies inhaled PM2.5 in ${stationName} by up to 6×.`,
          urgency: 'Priority',
        },
        {
          title: 'Train outdoors only during the 12 PM – 3 PM breeze window',
          detail: 'Jalukbari & riverfront stretches drop near AQI 98–114 midday when Brahmaputra winds disperse traffic fumes.',
          urgency: 'Timing',
        },
        {
          title: 'Monitor recovery heart rate & hydrate with electrolytes',
          detail: 'Elevated NO₂ and fine particulates slow oxygen recovery; add antioxidant-rich fruit after training.',
          urgency: 'Protection',
        },
      ];
    case 'normal':
    default:
      return [
        {
          title: `Limit prolonged outdoor stays near ${stationName} tonight`,
          detail: `City AQI sits at ${aqi} (Poor) with heavy PM2.5 from evening traffic & road dust. Keep outdoor errands crisp.`,
          urgency: 'Priority',
        },
        {
          title: 'Switch car AC to recirculation & mask up on bikes',
          detail: 'Recirculation blocks up to 70% of roadside PM2.5 spikes along Pan Bazaar, Fancy Bazaar, and GS Road.',
          urgency: 'Protection',
        },
        {
          title: 'Ventilate your home between 11 AM and 3 PM tomorrow',
          detail: 'Guwahati air clears temporarily midday before evening cooling traps pollutants again after 5 PM.',
          urgency: 'Timing',
        },
      ];
  }
}

export function computeRouteComparison(fromId: string, toId: string): RouteComparison {
  const fromSpot = GUWAHATI_HOTSPOTS.find((s) => s.id === fromId) ?? GUWAHATI_HOTSPOTS[0];
  const toSpot = GUWAHATI_HOTSPOTS.find((s) => s.id === toId) ?? GUWAHATI_HOTSPOTS[2];

  const baseDist =
    Math.hypot(toSpot.mapPos.x - fromSpot.mapPos.x, toSpot.mapPos.y - fromSpot.mapPos.y) / 42;
  const distanceKm = Math.max(2.4, Number((baseDist + 1.8).toFixed(1)));

  // Standard fastest arterial corridor passes closer to central congestion (Pan Bazaar / GS Road)
  const arterialPeak = Math.max(fromSpot.aqi, toSpot.aqi, 178);
  const standardAvgAqi = Math.round((fromSpot.aqi + toSpot.aqi + arterialPeak) / 3);
  const standardDuration = Math.round(distanceKm * 3.4 + 6);

  // Clean corridor arcs north toward Brahmaputra riverfront or south along foothill green belt
  const riverAnchor = { x: 245, y: 145 };
  const greenBypassAnchor = { x: 560, y: 245 };
  const useNorthArc = fromSpot.mapPos.x < 400 || toSpot.mapPos.x < 400;
  const midAnchor = useNorthArc ? riverAnchor : greenBypassAnchor;

  const cleanAvgAqi = Math.max(
    86,
    Math.round(standardAvgAqi * 0.67 - (useNorthArc ? 8 : 4))
  );
  const cleanDuration = standardDuration + 4;
  const cleanDistance = Number((distanceKm + 1.3).toFixed(1));

  const standardExposure = Math.round((standardAvgAqi * 0.66) * (standardDuration / 60) * 1.4);
  const cleanExposure = Math.round((cleanAvgAqi * 0.64) * (cleanDuration / 60) * 1.15);
  const reductionPct = Math.max(
    18,
    Math.min(44, Math.round(((standardExposure - cleanExposure) / Math.max(1, standardExposure)) * 100))
  );

  const cleanVia = useNorthArc
    ? 'Brahmaputra Riverfront & MG Road Promenade'
    : 'VIP Road · Six Mile Foothill Green Bypass';
  const fastVia =
    fromSpot.id === 'pan-bazaar' || toSpot.id === 'fancy-bazaar'
      ? 'AT Road · Paltan Bazaar Arterial'
      : 'GS Road · Ganeshguri Main Corridor';

  const standardMidX = Math.round((fromSpot.mapPos.x + toSpot.mapPos.x) / 2 + 12);
  const standardMidY = Math.round((fromSpot.mapPos.y + toSpot.mapPos.y) / 2 + 22);

  return {
    fromId: fromSpot.id,
    toId: toSpot.id,
    cleanRoute: {
      id: 'clean',
      title: 'Clean Air Corridor',
      via: cleanVia,
      avgAqi: cleanAvgAqi,
      durationMin: cleanDuration,
      distanceKm: cleanDistance,
      pm25ExposureUg: cleanExposure,
      status: getAqiStatus(cleanAvgAqi),
      tone: cleanAvgAqi <= 100 ? 'yellow' : 'orange',
      pathPoints: [fromSpot.mapPos, midAnchor, toSpot.mapPos],
      highlightNote: `${reductionPct}% lower PM2.5 inhaled · Breeze-assisted corridor`,
    },
    standardRoute: {
      id: 'fast',
      title: 'Fastest Arterial Route',
      via: fastVia,
      avgAqi: standardAvgAqi,
      durationMin: standardDuration,
      distanceKm,
      pm25ExposureUg: standardExposure,
      status: getAqiStatus(standardAvgAqi),
      tone: standardAvgAqi > 200 ? 'red' : 'orange',
      pathPoints: [fromSpot.mapPos, { x: standardMidX, y: standardMidY }, toSpot.mapPos],
      highlightNote: 'Heavy bus & two-wheeler exhaust pockets',
    },
    exposureReductionPct: reductionPct,
    aqiSaved: Math.max(12, standardAvgAqi - cleanAvgAqi),
  };
}

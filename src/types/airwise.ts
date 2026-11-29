export type HealthProfileId = 'normal' | 'kid' | 'asthma' | 'elderly' | 'athlete';

export type AqiCategory = 'Good' | 'Satisfactory' | 'Moderate' | 'Poor' | 'Very Poor' | 'Severe';

export type HotspotColorTone = 'red' | 'orange' | 'yellow';

export interface PollutantReading {
  id: 'pm25' | 'pm10' | 'o3' | 'no2';
  label: string;
  value: number;
  unit: string;
  safeLimit: number;
  status: string;
  tone: 'red' | 'orange' | 'yellow' | 'emerald';
}

export interface GuwahatiHotspot {
  id: string;
  name: string;
  locality: string;
  aqi: number;
  status: AqiCategory;
  tone: HotspotColorTone;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  dominantSource: string;
  openAqLocationId: number;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  /** Normalized SVG coordinates on the Guwahati map canvas (0-800 x 0-460) */
  mapPos: {
    x: number;
    y: number;
  };
  windNote: string;
}

export interface ForecastPoint {
  hourLabel: string;
  isoTime: string;
  aqi: number;
  pm25: number;
  tempC: number;
  dispersionNote: string;
}

export interface OpenAQSensorSummary {
  id: number;
  name: string;
  parameter: {
    id: number;
    name: string;
    units: string;
    displayName: string;
  };
  latest: {
    value: number;
    datetime: {
      utc: string;
      local: string;
    };
  };
}

export interface OpenAQLocationRecord {
  id: number;
  name: string;
  locality: string;
  timezone: string;
  country: {
    code: string;
    name: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  sensors: OpenAQSensorSummary[];
}

export interface GuwahatiAirQualityPayload {
  meta: {
    name: string;
    source: string;
    schemaVersion: string;
    fetchedAt: string;
    city: string;
  };
  composite: {
    aqi: number;
    status: AqiCategory;
    pm25: number;
    mainPollutantText: string;
    weather: {
      tempC: number;
      condition: string;
      humidity: number;
      windSpeedKmh: number;
      windDir: string;
    };
    pollutants: PollutantReading[];
  };
  hotspots: GuwahatiHotspot[];
  openAqResults: OpenAQLocationRecord[];
  forecast24h: ForecastPoint[];
}

export interface RouteOption {
  id: 'clean' | 'fast';
  title: string;
  via: string;
  avgAqi: number;
  durationMin: number;
  distanceKm: number;
  pm25ExposureUg: number;
  status: AqiCategory;
  tone: HotspotColorTone;
  pathPoints: Array<{ x: number; y: number }>;
  highlightNote: string;
}

export interface RouteComparison {
  fromId: string;
  toId: string;
  cleanRoute: RouteOption;
  standardRoute: RouteOption;
  exposureReductionPct: number;
  aqiSaved: number;
}

export interface PersonalizedTip {
  title: string;
  detail: string;
  urgency: 'Priority' | 'Timing' | 'Protection';
}

export interface CommunityReport {
  id: string;
  location: string;
  category: 'Dust & Construction' | 'Waste Burning' | 'Traffic Smoke' | 'Industrial Haze';
  note: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

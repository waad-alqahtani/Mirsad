export type Language = 'en' | 'ar';

export type RiskLevel = 'low' | 'moderate' | 'high';

export type StopType = 'fuel' | 'rest_area' | 'restaurant' | 'services' | 'mosque';

export type CameraType = 'speed_camera' | 'red_light_camera' | 'traffic_camera';

export type CoverageStatusType = 'strong' | 'weak' | 'no_coverage' | '5G' | '4G' | 'limited' | 'dead_zone';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface RouteWaypoint extends LatLng {
  name: string;
  distanceFromStartKm: number; // in km
  speedLimitKmH: number;
  weather: string;
  temperatureC: number;
  coverageStatus: CoverageStatusType;
  riskLevel: RiskLevel;
}

export interface RestStop {
  id: string;
  name: string;
  nameAr: string;
  type: StopType;
  distanceKm: number;
  eta: string;
  rating: number;
  facilities: string[];
  recommendedReason: string;
  recommendedReasonAr: string;
  addedToRoute?: boolean;
  lat: number;
  lng: number;
  hasMosque?: boolean;
  prayerName?: string;
  prayerNameAr?: string;
  prayerTime?: string;
}

export interface CoverageZone {
  id: string;
  name: string;
  nameAr: string;
  startKm: number;
  endKm: number;
  status: CoverageStatusType;
  description: string;
  descriptionAr: string;
  center: LatLng;
}

export interface RoadCamera {
  id: string;
  name: string;
  nameAr: string;
  type: CameraType;
  locationKm: number;
  speedLimitKmH: number;
  lat: number;
  lng: number;
}

export interface WeatherCondition {
  location: string;
  locationAr: string;
  temperatureC: number;
  condition: string;
  conditionAr: string;
  windSpeedKmH: number;
  humidity: number;
  visibilityKm: number;
  warning?: string;
  warningAr?: string;
}

export interface SmartAlert {
  id: string;
  type: 'speed' | 'coverage' | 'rest' | 'weather' | 'risk' | 'camera' | 'speed_change';
  severity: 'warning' | 'info' | 'danger';
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  timestamp: string;
  active: boolean;
  actionRequired?: string;
  actionRequiredAr?: string;
}

export interface RiskFactor {
  factor: string;
  factorAr: string;
  impact: 'low' | 'medium' | 'high';
  description: string;
  descriptionAr: string;
}

export interface TripRiskScore {
  level: RiskLevel;
  scoreNumber: number; // 0 to 100
  title: string;
  titleAr: string;
  explanation: string;
  explanationAr: string;
  factors: RiskFactor[];
}

export interface SmartRecommendation {
  id: string;
  title: string;
  titleAr: string;
  type: 'stop' | 'speed' | 'coverage' | 'rest' | 'safety' | 'camera';
  reason: string;
  reasonAr: string;
  locationKm?: number;
  actionLabel?: string;
  actionLabelAr?: string;
}

export interface TripData {
  id: string;
  origin: string;
  originAr: string;
  destination: string;
  destinationAr: string;
  departureDate: string;
  departureTime: string;
  totalDistanceKm: number;
  estimatedDurationHours: number;
  estimatedDurationMinutes: number;
  expectedArrivalTime: string;
  waypoints: RouteWaypoint[];
  stops: RestStop[];
  coverageZones: CoverageZone[];
  roadCameras: RoadCamera[];
  weatherConditions: WeatherCondition[];
  riskScore: TripRiskScore;
  smartRecommendations: SmartRecommendation[];
  prayerTimesStop?: boolean;
  accessibilityNeeds?: boolean;
  prayerTimesList?: Array<{ name: string; nameAr: string; time: string; locationKm: number }>;
}

export interface LastKnownLocation {
  name?: string;
  nameAr?: string;
  locationName?: string;
  locationNameAr?: string;
  distanceKm: number;
  lat: number;
  lng: number;
  speedKmH?: number;
  bearingDeg?: number;
  timestamp: string;
}

export interface PredictedLocation {
  distanceKm: number;
  lat: number;
  lng: number;
  confidenceScore: number; // 0-100%
  description: string;
  descriptionAr: string;
  estimatedTimestamp: string;
}

export interface LiveSimulationState {
  currentDistanceKm: number;
  currentSpeedKmH: number;
  drivingDurationMinutes: number;
  isPlaying: boolean;
  simulationSpeed: number; // 1x, 2x, 5x, 10x
  completed: boolean;
  addedStops: string[];
  speedWarningCount: number;
  coverageWarningCount: number;
  restWarningCount: number;
  cameraWarningCount: number;
  speedChangeWarningCount?: number;
  lastKnownLocation: LastKnownLocation | null;
  predictedLocation?: PredictedLocation | null;
  rescueSyncStatus?: 'offline_queued' | 'synced_to_rescue' | 'broadcasting';
  activeAlerts: SmartAlert[];
  dismissedAlertIds: string[];
}

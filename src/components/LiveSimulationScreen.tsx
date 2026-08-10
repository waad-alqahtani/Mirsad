import React from 'react';
import { TripData, Language, LiveSimulationState } from '../types';
import { getTranslation } from '../translations';
import { MapView } from './MapView';
import { Play, Pause, RotateCcw, Gauge, Radio, Coffee, ShieldAlert, ChevronRight, Camera, WifiOff, MapPin, Sparkles, AlertTriangle } from 'lucide-react';

interface LiveSimulationScreenProps {
  trip: TripData;
  language: Language;
  simState: LiveSimulationState;
  onUpdateSimState: (updater: (prev: LiveSimulationState) => LiveSimulationState) => void;
  onFinishTrip: () => void;
}

export const LiveSimulationScreen: React.FC<LiveSimulationScreenProps> = ({
  trip,
  language,
  simState,
  onUpdateSimState,
  onFinishTrip
}) => {
  // Current waypoint details based on distance
  const waypoints = trip.waypoints;
  const currentDistance = simState.currentDistanceKm;
  const currentWpIndex = waypoints.findIndex(w => currentDistance <= w.distanceFromStartKm);
  const currentWp = currentWpIndex !== -1 ? waypoints[currentWpIndex] : waypoints[waypoints.length - 1];
  const speedLimit = currentWp?.speedLimitKmH || 120;

  // Network Coverage status for current position
  const currentCoverageZone = trip.coverageZones.find(cz => currentDistance >= cz.startKm && currentDistance <= cz.endKm);
  const nextWeakOrDeadZone = trip.coverageZones.find(cz => cz.startKm > currentDistance && (cz.status === 'no_coverage' || cz.status === 'weak'));

  // Distance & time to next coverage deadzone
  const distToNextDeadzone = nextWeakOrDeadZone ? Math.max(0, Math.round(nextWeakOrDeadZone.startKm - currentDistance)) : null;
  const timeToNextDeadzone = distToNextDeadzone && simState.currentSpeedKmH > 0
    ? Math.round((distToNextDeadzone / simState.currentSpeedKmH) * 60)
    : null;

  // Nearby Road Camera
  const nearbyCamera = trip.roadCameras?.find(cam => cam.locationKm > currentDistance && cam.locationKm - currentDistance <= 10);
  const cameraDistance = nearbyCamera ? (nearbyCamera.locationKm - currentDistance).toFixed(1) : null;

  // Toggle play/pause
  const togglePlay = () => {
    onUpdateSimState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  // Adjust current vehicle speed manually
  const adjustSpeed = (deltaKmH: number) => {
    onUpdateSimState(prev => ({
      ...prev,
      currentSpeedKmH: Math.max(0, Math.min(200, prev.currentSpeedKmH + deltaKmH))
    }));
  };

  // Change simulation speed multiplier
  const setMultiplier = (multiplier: number) => {
    onUpdateSimState(prev => ({ ...prev, simulationSpeed: multiplier }));
  };

  // Reset journey
  const resetJourney = () => {
    onUpdateSimState(prev => ({
      ...prev,
      currentDistanceKm: 0,
      currentSpeedKmH: 120,
      drivingDurationMinutes: 0,
      isPlaying: false,
      completed: false,
      speedWarningCount: 0,
      coverageWarningCount: 0,
      restWarningCount: 0,
      cameraWarningCount: 0,
      activeAlerts: [],
      dismissedAlertIds: []
    }));
  };

  // Remaining Calculations
  const remainingKm = Math.max(0, trip.totalDistanceKm - simState.currentDistanceKm);
  const remainingMinutes = simState.currentSpeedKmH > 0
    ? Math.round((remainingKm / simState.currentSpeedKmH) * 60)
    : 0;

  // Next stop
  const nextStop = trip.stops.find(s => s.distanceKm > simState.currentDistanceKm) || trip.stops[trip.stops.length - 1];

  // Dismiss an alert
  const dismissAlert = (alertId: string) => {
    onUpdateSimState(prev => ({
      ...prev,
      dismissedAlertIds: [...prev.dismissedAlertIds, alertId]
    }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-6 px-4">
      {/* Simulation Top Bar Controls */}
      <div className="bg-white border border-stone-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            className={`px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all active:scale-95 ${
              simState.isPlaying
                ? 'bg-stone-900 hover:bg-stone-800 text-white'
                : 'bg-orange-600 hover:bg-orange-500 text-white shadow-orange-600/20'
            }`}
          >
            {simState.isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-white" />
                <span>{getTranslation(language, 'pauseSim')}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>{getTranslation(language, 'resumeSim')}</span>
              </>
            )}
          </button>

          <button
            onClick={resetJourney}
            className="p-3 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl transition-all border border-stone-200"
            title={getTranslation(language, 'resetSim')}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Speed Multipliers */}
        <div className="flex items-center gap-1.5 bg-stone-100 p-1.5 rounded-xl border border-stone-200">
          <span className="text-[10px] font-black uppercase tracking-wider text-stone-500 px-2">
            {getTranslation(language, 'simSpeedLabel')}:
          </span>
          {[1, 2, 5, 10].map(mult => (
            <button
              key={mult}
              onClick={() => setMultiplier(mult)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black font-mono transition-all ${
                simState.simulationSpeed === mult
                  ? 'bg-orange-600 text-white shadow'
                  : 'text-stone-600 hover:bg-stone-200'
              }`}
            >
              {mult}x
            </button>
          ))}
        </div>

        {/* Finish / Report */}
        <button
          onClick={onFinishTrip}
          className="bg-stone-900 hover:bg-stone-800 text-white border border-stone-800 text-xs font-black uppercase tracking-wider px-4 py-3 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
        >
          <span>{getTranslation(language, 'finishTrip')}</span>
          <ChevronRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      </div>

      {/* Active Alerts Banner Overlay */}
      {simState.activeAlerts.filter(a => !simState.dismissedAlertIds.includes(a.id)).map(alert => (
        <div
          key={alert.id}
          className={`p-4 rounded-2xl border shadow-md flex items-start justify-between gap-3 ${
            alert.type === 'speed' ? 'bg-red-50 border-red-200 text-red-950' :
            alert.type === 'camera' ? 'bg-amber-50 border-amber-300 text-amber-950' :
            alert.type === 'rest' ? 'bg-orange-50 border-orange-200 text-orange-950' :
            'bg-stone-900 border-stone-800 text-white'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-white border border-current shrink-0">
              {alert.type === 'speed' ? <ShieldAlert className="w-6 h-6 text-red-600" /> :
               alert.type === 'camera' ? <Camera className="w-6 h-6 text-amber-600" /> :
               alert.type === 'rest' ? <Coffee className="w-6 h-6 text-orange-600" /> :
               <Radio className="w-6 h-6 text-stone-800" />}
            </div>
            <div>
              <h4 className="font-black text-sm sm:text-base tracking-tight uppercase">
                {language === 'ar' ? alert.titleAr : alert.title}
              </h4>
              <p className="text-xs sm:text-sm mt-0.5 leading-relaxed font-medium">
                {language === 'ar' ? alert.messageAr : alert.message}
              </p>
              {alert.actionRequired && (
                <span className="inline-block bg-white px-2.5 py-1 rounded-md text-xs font-bold mt-2 border border-current text-stone-900 shadow-sm">
                  👉 {language === 'ar' ? alert.actionRequiredAr : alert.actionRequired}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => dismissAlert(alert.id)}
            className="bg-white hover:bg-stone-100 text-stone-900 text-xs px-3 py-1.5 rounded-lg border border-stone-300 font-bold uppercase tracking-wider"
          >
            {getTranslation(language, 'dismissAlert')}
          </button>
        </div>
      ))}

      {/* Main Interactive Map during simulation */}
      <MapView
        trip={trip}
        language={language}
        simulatedDistanceKm={simState.currentDistanceKm}
        simulatedSpeedKmH={simState.currentSpeedKmH}
      />

      {/* Mirsad Smart Engine Recommendation Card */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-900 to-stone-950 text-white rounded-2xl p-5 border border-stone-800 shadow-lg space-y-3">
        <div className="flex items-center justify-between border-b border-stone-800 pb-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-500 animate-pulse" />
            <h3 className="font-black text-sm uppercase tracking-wider text-orange-400">
              {getTranslation(language, 'mirsadEngineTitle')}
            </h3>
          </div>
          <span className="bg-orange-600/20 text-orange-400 border border-orange-500/30 text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-bold">
            Realtime Telemetry Active
          </span>
        </div>

        <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-medium">
          {currentCoverageZone?.status === 'no_coverage' ? (
            language === 'ar'
              ? 'أنت حالياً تنطلق عبر منطقة بدون تغطية شبكة. نحفظ بيانات GPS لموقعك باستمرار، ونقترح الالتزام بالسرعة المحددة وتجنب التوقف في غير الأماكن المخصصة.'
              : 'You are currently driving through a network dead zone. Your last known location is continuously stored offline, and offline routing remains fully active.'
          ) : simState.currentSpeedKmH > speedLimit ? (
            language === 'ar'
              ? `سرعتك الحالية (${simState.currentSpeedKmH} كم/س) تتجاوز السرعة المحددة (${speedLimit} كم/س). يرجى تخفيف السرعة لتفادي مخالفات الرادار وضمان سلامتك.`
              : `Your current speed (${simState.currentSpeedKmH} km/h) exceeds the posted speed limit (${speedLimit} km/h). Please slow down to maintain safety.`
          ) : (
            language === 'ar'
              ? `ظروف القيادة ممتازة. السرعة متوافقة مع الحد المسموح (${speedLimit} كم/س). الاستراحة الموصى بها القادمة بعد ${(nextStop.distanceKm - simState.currentDistanceKm).toFixed(0)} كم.`
              : `Optimal driving conditions. Vehicle speed is aligned with posted limit (${speedLimit} km/h). Next recommended stop in ${(nextStop.distanceKm - simState.currentDistanceKm).toFixed(0)} km.`
          )}
        </p>
      </div>

      {/* Driver Cockpit Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Speedometer & Adjusters */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-stone-400 font-black uppercase tracking-widest">
            <span className="flex items-center gap-1.5 text-orange-600">
              <Gauge className="w-4 h-4" />
              {getTranslation(language, 'currentSpeed')}
            </span>
            <span className="bg-stone-100 px-2 py-0.5 rounded text-stone-800 font-mono font-bold">
              Limit: {speedLimit} KM/H
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <div className={`text-4xl sm:text-5xl font-black font-mono tracking-tight ${
              simState.currentSpeedKmH > speedLimit ? 'text-red-600 animate-pulse' : 'text-stone-900'
            }`}>
              {simState.currentSpeedKmH}
              <span className="text-xs font-sans text-stone-400 ml-1">KM/H</span>
            </div>

            {/* Accelerate / Brake Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => adjustSpeed(-10)}
                className="bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 text-xs font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg active:scale-95"
              >
                {getTranslation(language, 'decelerateSpeed')}
              </button>
              <button
                onClick={() => adjustSpeed(10)}
                className="bg-orange-600 hover:bg-orange-500 text-white text-xs font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg shadow active:scale-95"
              >
                {getTranslation(language, 'accelerateSpeed')}
              </button>
            </div>
          </div>

          <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden border border-stone-200">
            <div
              className={`h-full transition-all duration-300 ${
                simState.currentSpeedKmH > speedLimit ? 'bg-red-600' : 'bg-orange-600'
              }`}
              style={{ width: `${Math.min(100, (simState.currentSpeedKmH / 160) * 100)}%` }}
            />
          </div>
        </div>

        {/* Network Coverage Status Card */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-stone-400 font-black uppercase tracking-widest">
            <span className="flex items-center gap-1.5 text-stone-800">
              <Radio className="w-4 h-4 text-orange-600" />
              {getTranslation(language, 'coverageStatus')}
            </span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
              currentCoverageZone?.status === 'no_coverage' ? 'bg-red-100 text-red-700' :
              currentCoverageZone?.status === 'weak' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {currentCoverageZone?.status === 'no_coverage' ? getTranslation(language, 'noCoverage') :
               currentCoverageZone?.status === 'weak' ? getTranslation(language, 'weakCoverage') :
               getTranslation(language, 'strongCoverage')}
            </span>
          </div>

          {currentCoverageZone?.status === 'no_coverage' ? (
            <div className="bg-red-50 p-3 rounded-xl border border-red-200 space-y-2">
              <div className="flex items-center gap-1.5 text-red-700 font-bold text-xs">
                <WifiOff className="w-4 h-4 shrink-0" />
                <span>{getTranslation(language, 'currentlyInNoCoverage')}</span>
              </div>
              {simState.lastKnownLocation && (
                <div className="text-[11px] text-red-900 border-t border-red-200/80 pt-1.5 space-y-0.5">
                  <div className="font-bold text-[10px] uppercase text-red-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {getTranslation(language, 'lastKnownLocation')}
                  </div>
                  <div className="font-mono font-bold">
                    {language === 'ar' ? simState.lastKnownLocation.locationNameAr : simState.lastKnownLocation.locationName}
                  </div>
                  <div className="text-[10px] text-red-600 font-mono">
                    KM {simState.lastKnownLocation.distanceKm.toFixed(0)} • {simState.lastKnownLocation.timestamp}
                  </div>
                </div>
              )}

              {/* AI Location Prediction details */}
              {simState.predictedLocation && (
                <div className="bg-stone-900 text-white p-2.5 rounded-lg text-[11px] space-y-1 mt-2">
                  <div className="text-orange-400 font-bold text-[10px] uppercase flex items-center justify-between">
                    <span>🤖 {language === 'ar' ? 'الموقع المتوقع بالذكاء الاصطناعي' : 'AI Estimated Current Location'}</span>
                    <span className="bg-orange-600/30 text-orange-300 px-1.5 py-0.2 rounded font-mono">
                      {simState.predictedLocation.confidenceScore}% {language === 'ar' ? 'دقة' : 'confidence'}
                    </span>
                  </div>
                  <div className="text-stone-300 font-medium leading-tight">
                    {language === 'ar' ? simState.predictedLocation.descriptionAr : simState.predictedLocation.description}
                  </div>
                </div>
              )}
            </div>
          ) : nextWeakOrDeadZone && distToNextDeadzone !== null ? (
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 space-y-1">
              <div className="text-amber-800 font-bold text-xs flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                {getTranslation(language, 'weakCoverageAhead')}
              </div>
              <p className="text-[11px] text-amber-900 font-medium">
                {getTranslation(language, 'enteringAreaIn')} <strong className="font-mono">{distToNextDeadzone} km</strong> (~{timeToNextDeadzone} min).
              </p>
            </div>
          ) : (
            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>Full Cellular Network Active (5G / 4G)</span>
            </div>
          )}
        </div>

        {/* Road Camera Proactive Card */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-stone-400 font-black uppercase tracking-widest">
            <span className="flex items-center gap-1.5 text-stone-800">
              <Camera className="w-4 h-4 text-orange-600" />
              {getTranslation(language, 'layerCameras')}
            </span>
            <span className="bg-stone-100 px-2 py-0.5 rounded text-stone-700 text-[10px] font-bold">
              Radar Sensor
            </span>
          </div>

          {nearbyCamera ? (
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-amber-900 font-bold text-xs">
                  {language === 'ar' ? nearbyCamera.nameAr : nearbyCamera.name}
                </span>
                <span className="bg-amber-600 text-white font-mono text-[10px] font-black px-1.5 py-0.5 rounded">
                  {nearbyCamera.speedLimitKmH} KM/H
                </span>
              </div>
              <div className="text-xs text-amber-800 font-mono font-bold">
                {getTranslation(language, 'cameraDistance')}: {cameraDistance} KM
              </div>
            </div>
          ) : (
            <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-xs text-stone-500 font-medium text-center">
              No road cameras within 10 km
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


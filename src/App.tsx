import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { TripPlannerScreen } from './components/TripPlannerScreen';
import { TripOverviewScreen } from './components/TripOverviewScreen';
import { RouteDetailsScreen } from './components/RouteDetailsScreen';
import { RecommendedStopsScreen } from './components/RecommendedStopsScreen';
import { LiveSimulationScreen } from './components/LiveSimulationScreen';
import { TripSummaryScreen } from './components/TripSummaryScreen';
import { defaultTripMadinahRiyadh, generateDynamicTripData } from './data/mockRoutes';
import { TripData, Language, LiveSimulationState, SmartAlert } from './types';

export default function App() {
  const [language, setLanguage] = useState<Language>('ar');
  const [activeTab, setActiveTab] = useState<TabType>('planner');
  const [trip, setTrip] = useState<TripData>(defaultTripMadinahRiyadh);
  const [hasActiveTrip, setHasActiveTrip] = useState<boolean>(true);
  const [addedStopIds, setAddedStopIds] = useState<string[]>(['stop-1', 'stop-2']);

  // Live simulation state
  const [simState, setSimState] = useState<LiveSimulationState>({
    currentDistanceKm: 0,
    currentSpeedKmH: 120,
    drivingDurationMinutes: 0,
    isPlaying: false,
    simulationSpeed: 2, // Default 2x speed for good demo pacing
    completed: false,
    addedStops: ['stop-1', 'stop-2'],
    speedWarningCount: 0,
    coverageWarningCount: 0,
    restWarningCount: 0,
    activeAlerts: [],
    dismissedAlertIds: []
  });

  const simIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Set html attribute dir="rtl" or "ltr" according to language
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // Handle Planning a New Trip (calls Express Backend API with client fallback)
  const handlePlanTrip = async (origin: string, destination: string, date: string, time: string) => {
    let newTrip: TripData | null = null;
    try {
      const res = await fetch('/api/plan-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, destination, departureDate: date, departureTime: time })
      });
      const data = await res.json();
      if (data.trip) {
        newTrip = data.trip;
      }
    } catch (err) {
      console.warn('Backend plan-trip offline, using dynamic trip generator:', err);
    }

    if (!newTrip) {
      newTrip = generateDynamicTripData(origin, destination, date, time);
    }

    setTrip(newTrip);
    setHasActiveTrip(true);
    setAddedStopIds(newTrip.stops.slice(0, 2).map((s: any) => s.id));

    // Reset simulation
    setSimState({
      currentDistanceKm: 0,
      currentSpeedKmH: 120,
      drivingDurationMinutes: 0,
      isPlaying: false,
      simulationSpeed: 2,
      completed: false,
      addedStops: newTrip.stops.slice(0, 2).map((s: any) => s.id),
      speedWarningCount: 0,
      coverageWarningCount: 0,
      restWarningCount: 0,
      activeAlerts: [],
      dismissedAlertIds: []
    });
    setActiveTab('overview');
  };

  // Toggle Language
  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'ar' : 'en'));
  };

  // Quick Demo Route Selection
  const handleQuickDemoClick = () => {
    setTrip(defaultTripMadinahRiyadh);
    setHasActiveTrip(true);
    setSimState({
      currentDistanceKm: 0,
      currentSpeedKmH: 120,
      drivingDurationMinutes: 0,
      isPlaying: false,
      simulationSpeed: 2,
      completed: false,
      addedStops: ['stop-1', 'stop-2'],
      speedWarningCount: 0,
      coverageWarningCount: 0,
      restWarningCount: 0,
      activeAlerts: [],
      dismissedAlertIds: []
    });
    setActiveTab('overview');
  };

  // Toggle adding a rest stop to current route
  const handleToggleAddStop = (stopId: string) => {
    setAddedStopIds(prev =>
      prev.includes(stopId) ? prev.filter(id => id !== stopId) : [...prev, stopId]
    );
  };

  // Live Simulation Ticker
  useEffect(() => {
    if (simState.isPlaying && !simState.completed) {
      simIntervalRef.current = setInterval(() => {
        setSimState(prev => {
          // Increment distance based on speed and multiplier
          const distanceStepKm = (prev.currentSpeedKmH / 3600) * 15 * prev.simulationSpeed;
          const nextDistance = Math.min(trip.totalDistanceKm, prev.currentDistanceKm + distanceStepKm);
          const nextDuration = prev.drivingDurationMinutes + (0.25 * prev.simulationSpeed);

          // Find current waypoint & speed limit
          const currentWpIndex = trip.waypoints.findIndex(w => nextDistance <= w.distanceFromStartKm);
          const currentWp = currentWpIndex !== -1 ? trip.waypoints[currentWpIndex] : trip.waypoints[trip.waypoints.length - 1];
          const speedLimit = currentWp?.speedLimitKmH || 120;
          const prevWp = currentWpIndex > 0 ? trip.waypoints[currentWpIndex - 1] : trip.waypoints[0];

          // Check network coverage zones
          let currentCoverageZone = trip.coverageZones.find(cz => nextDistance >= cz.startKm && nextDistance <= cz.endKm);
          let nextCoverageZone = trip.coverageZones.find(cz => cz.startKm > nextDistance && cz.startKm - nextDistance <= 20);

          const newAlerts: SmartAlert[] = [];
          let speedCountDelta = 0;
          let coverageCountDelta = 0;
          let restCountDelta = 0;
          let cameraCountDelta = 0;

          // 1. SPEED LIMIT EXCEEDED ALERT
          if (prev.currentSpeedKmH > speedLimit) {
            newAlerts.push({
              id: 'speed-alert-live',
              type: 'speed',
              severity: 'warning',
              title: 'Speed Limit Exceeded',
              titleAr: '⚠️ تجاوز السرعة المحددة!',
              message: `Your current speed (${prev.currentSpeedKmH} km/h) exceeds the posted speed limit (${speedLimit} km/h).`,
              messageAr: `سرعتك الحالية (${prev.currentSpeedKmH} كم/س) تتجاوز الحد المسموح (${speedLimit} كم/س).`,
              timestamp: new Date().toLocaleTimeString(),
              active: true,
              actionRequired: 'Slow down immediately',
              actionRequiredAr: 'خفّض السرعة فوراً'
            });
            if (!prev.activeAlerts.some(a => a.id === 'speed-alert-live')) {
              speedCountDelta = 1;
            }
          }

          // 2. SPEED LIMIT CHANGE AHEAD ALERT
          if (prevWp && prevWp.speedLimitKmH !== currentWp.speedLimitKmH) {
            newAlerts.push({
              id: 'speed-change-alert',
              type: 'speed',
              severity: 'info',
              title: 'Speed Limit Changed',
              titleAr: '⚠️ انتبه: تغير السرعة المحددة',
              message: `The speed limit is now ${currentWp.speedLimitKmH} km/h (previously ${prevWp.speedLimitKmH} km/h).`,
              messageAr: `السرعة المحددة حالياً هي ${currentWp.speedLimitKmH} كم/س (كانت ${prevWp.speedLimitKmH} كم/س).`,
              timestamp: new Date().toLocaleTimeString(),
              active: true
            });
          }

          // 3. NETWORK COVERAGE ALERTS
          if (currentCoverageZone) {
            if (currentCoverageZone.status === 'no_coverage') {
              // Currently in Dead Zone
              newAlerts.push({
                id: 'no-coverage-active',
                type: 'coverage',
                severity: 'warning',
                title: 'No Network Coverage Zone',
                titleAr: '🔴 منطقة بدون تغطية شبكة الجوال',
                message: 'You are currently driving through a zone with no cellular network signal. Navigation is using offline cached data.',
                messageAr: 'أنت حالياً داخل منطقة انقطاع تام للتغطية. الملاحة تعمل بالخرائط المحفوظة offline.',
                timestamp: new Date().toLocaleTimeString(),
                active: true,
                actionRequired: 'Emergency calls only',
                actionRequiredAr: 'طوارئ فقط - استخدم الخريطة المحفوظة'
              });
              if (!prev.activeAlerts.some(a => a.id === 'no-coverage-active')) {
                coverageCountDelta = 1;
              }
            } else if (currentCoverageZone.status === 'weak') {
              newAlerts.push({
                id: 'weak-coverage-active',
                type: 'coverage',
                severity: 'info',
                title: 'Weak Cellular Coverage Zone',
                titleAr: '🟡 منطقة تغطية ضعيفة',
                message: 'Cellular network signal is weak in this area. Data transfers may slow down.',
                messageAr: 'تغطية شبكة الجوال ضعيفة في هذه المنطقة.',
                timestamp: new Date().toLocaleTimeString(),
                active: true
              });
            }
          } else if (nextCoverageZone && (nextCoverageZone.status === 'no_coverage' || nextCoverageZone.status === 'weak')) {
            // Approaching Dead Zone
            const distToZone = Math.round(nextCoverageZone.startKm - nextDistance);
            const timeToZoneMins = Math.round((distToZone / prev.currentSpeedKmH) * 60);

            newAlerts.push({
              id: 'approaching-deadzone',
              type: 'coverage',
              severity: 'info',
              title: nextCoverageZone.status === 'no_coverage' ? 'No Network Coverage Ahead' : 'Weak Coverage Ahead',
              titleAr: nextCoverageZone.status === 'no_coverage' ? '📡 منطقة انقطاع تغطية قادمة' : '📡 تغطية ضعيفة قادمة',
              message: `You will enter an area with limited network coverage in approximately ${distToZone} km (~${timeToZoneMins} min).`,
              messageAr: `ستدخل منطقة ذات تغطية محدودة خلال ${distToZone} كم تقريباً (حوالي ${timeToZoneMins} دقيقة).`,
              timestamp: new Date().toLocaleTimeString(),
              active: true
            });
            if (!prev.activeAlerts.some(a => a.id === 'approaching-deadzone')) {
              coverageCountDelta = 1;
            }
          }

          // Track last known location if inside no-coverage zone
          let lastKnownLoc = prev.lastKnownLocation;
          let predictedLoc = prev.predictedLocation;
          let rescueSync: 'offline_queued' | 'synced_to_rescue' | 'broadcasting' = prev.rescueSyncStatus || 'synced_to_rescue';

          if (!currentCoverageZone || currentCoverageZone.status === 'strong' || currentCoverageZone.status === '5G' || currentCoverageZone.status === '4G') {
            lastKnownLoc = {
              lat: currentWp.lat,
              lng: currentWp.lng,
              distanceKm: nextDistance,
              speedKmH: prev.currentSpeedKmH,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              locationName: currentWp.name,
              locationNameAr: currentWp.nameAr
            };
            predictedLoc = null;
            rescueSync = 'synced_to_rescue';
          } else if (currentCoverageZone.status === 'no_coverage') {
            // Compute AI trajectory extrapolation
            predictedLoc = {
              distanceKm: nextDistance,
              lat: currentWp.lat,
              lng: currentWp.lng,
              confidenceScore: 94,
              description: `AI trajectory prediction based on last speed (${prev.currentSpeedKmH} km/h) and planned route corridor.`,
              descriptionAr: `تقدير الموقع بالذكاء الاصطناعي بناءً على آخر سرعة مسجلة (${prev.currentSpeedKmH} كم/س) ومسار الرحلة المخطط.`,
              estimatedTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            rescueSync = 'offline_queued';
          }

          // 4. ROAD CAMERA ALERTS
          if (trip.roadCameras) {
            const upcomingCamera = trip.roadCameras.find(
              cam => cam.locationKm > nextDistance && cam.locationKm - nextDistance <= 5
            );

            if (upcomingCamera) {
              const camDist = (upcomingCamera.locationKm - nextDistance).toFixed(1);
              const camName = upcomingCamera.name;
              const camNameAr = upcomingCamera.nameAr;

              newAlerts.push({
                id: `camera-alert-${upcomingCamera.id}`,
                type: 'camera',
                severity: 'warning',
                title: 'Road Camera Ahead',
                titleAr: '📷 رادار / كاميرا طريق قادمة',
                message: `${camName} located in ${camDist} km. Speed limit: ${upcomingCamera.speedLimitKmH} km/h.`,
                messageAr: `${camNameAr} على بعد ${camDist} كم. السرعة المحددة: ${upcomingCamera.speedLimitKmH} كم/س.`,
                timestamp: new Date().toLocaleTimeString(),
                active: true,
                actionRequired: `Maintain ${upcomingCamera.speedLimitKmH} km/h`,
                actionRequiredAr: `الالتزام بسرعة ${upcomingCamera.speedLimitKmH} كم/س`
              });
              if (!prev.activeAlerts.some(a => a.id === `camera-alert-${upcomingCamera.id}`)) {
                cameraCountDelta = 1;
              }
            }
          }

          // 5. REST BREAK ALERT (driven > 120 mins)
          if (nextDuration >= 120) {
            newAlerts.push({
              id: 'rest-alert-live',
              type: 'rest',
              severity: 'warning',
              title: 'Time for a Rest Break',
              titleAr: '☕ حان وقت الاستراحة',
              message: `You have been driving continuously for over 2 hours. Consider taking a break at the next stop.`,
              messageAr: `لقد قدت السيارة لأكثر من ساعتين متواصلة. يُنصح بأخذ قسط من الراحة في الاستراحة القادمة.`,
              timestamp: new Date().toLocaleTimeString(),
              active: true
            });
            if (!prev.activeAlerts.some(a => a.id === 'rest-alert-live')) {
              restCountDelta = 1;
            }
          }

          // Check completion
          const isFinished = nextDistance >= trip.totalDistanceKm;

          return {
            ...prev,
            currentDistanceKm: nextDistance,
            drivingDurationMinutes: nextDuration,
            completed: isFinished,
            isPlaying: !isFinished,
            activeAlerts: newAlerts,
            lastKnownLocation: lastKnownLoc,
            predictedLocation: predictedLoc,
            rescueSyncStatus: rescueSync,
            speedWarningCount: prev.speedWarningCount + speedCountDelta,
            coverageWarningCount: prev.coverageWarningCount + coverageCountDelta,
            restWarningCount: prev.restWarningCount + restCountDelta,
            cameraWarningCount: (prev.cameraWarningCount || 0) + cameraCountDelta
          };
        });
      }, 1000);
    } else {
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    }

    return () => {
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    };
  }, [simState.isPlaying, simState.completed, trip.totalDistanceKm, trip.waypoints]);

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#1C1917] flex flex-col font-sans selection:bg-orange-600 selection:text-white">
      {/* Top Header */}
      <Header
        language={language}
        onToggleLanguage={toggleLanguage}
        onQuickDemoClick={handleQuickDemoClick}
      />

      {/* Navigation Bar */}
      <Navigation
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        language={language}
        hasActiveTrip={hasActiveTrip}
        isSimulating={simState.isPlaying}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-12 pt-2">
        {activeTab === 'planner' && (
          <TripPlannerScreen
            language={language}
            onPlanTrip={handlePlanTrip}
            onSelectPreset={handleQuickDemoClick}
          />
        )}

        {activeTab === 'overview' && (
          <TripOverviewScreen
            trip={trip}
            language={language}
            onStartSimulation={() => setActiveTab('simulation')}
          />
        )}

        {activeTab === 'details' && (
          <RouteDetailsScreen trip={trip} language={language} />
        )}

        {activeTab === 'stops' && (
          <RecommendedStopsScreen
            trip={trip}
            language={language}
            onToggleAddStop={handleToggleAddStop}
            addedStopIds={addedStopIds}
          />
        )}

        {activeTab === 'simulation' && (
          <LiveSimulationScreen
            trip={trip}
            language={language}
            simState={simState}
            onUpdateSimState={setSimState}
            onFinishTrip={() => setActiveTab('summary')}
          />
        )}

        {activeTab === 'summary' && (
          <TripSummaryScreen
            trip={trip}
            language={language}
            simState={simState}
            onPlanNewTrip={() => setActiveTab('planner')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-6 px-4 text-center text-xs text-stone-400 font-bold uppercase tracking-widest">
        <p>Mirsad AI Smart Highway Engine — Editorial Highway Safety Assistant</p>
      </footer>
    </div>
  );
}

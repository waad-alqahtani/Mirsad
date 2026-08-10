import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { TripData, Language, RoadCamera } from '../types';
import { getTranslation } from '../translations';
import { Navigation, Radio, Camera, MapPin, Layers, Eye, EyeOff } from 'lucide-react';

interface MapViewProps {
  trip: TripData;
  simulatedDistanceKm?: number;
  simulatedSpeedKmH?: number;
  language: Language;
  interactive?: boolean;
}

export const MapView: React.FC<MapViewProps> = ({
  trip,
  simulatedDistanceKm = 0,
  simulatedSpeedKmH = 120,
  language,
  interactive = true
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const vehicleMarkerRef = useRef<L.Marker | null>(null);
  const layersGroupRef = useRef<{
    coverage: L.LayerGroup;
    cameras: L.LayerGroup;
    stops: L.LayerGroup;
  } | null>(null);

  const [mapLoaded, setMapLoaded] = useState<boolean>(false);
  const [fallbackMode, setFallbackMode] = useState<boolean>(false);

  // Layer Visibility Toggles
  const [showCoverage, setShowCoverage] = useState<boolean>(true);
  const [showCameras, setShowCameras] = useState<boolean>(true);
  const [showStops, setShowStops] = useState<boolean>(true);

  const waypoints = trip.waypoints;
  let currentLat = waypoints[0]?.lat || 24.4672;
  let currentLng = waypoints[0]?.lng || 39.6112;

  // Interpolate precise position between waypoints
  if (waypoints.length > 1) {
    for (let i = 0; i < waypoints.length - 1; i++) {
      const w1 = waypoints[i];
      const w2 = waypoints[i + 1];
      if (simulatedDistanceKm >= w1.distanceFromStartKm && simulatedDistanceKm <= w2.distanceFromStartKm) {
        const segTotal = w2.distanceFromStartKm - w1.distanceFromStartKm;
        const segProgress = segTotal > 0 ? (simulatedDistanceKm - w1.distanceFromStartKm) / segTotal : 0;
        currentLat = w1.lat + (w2.lat - w1.lat) * segProgress;
        currentLng = w1.lng + (w2.lng - w1.lng) * segProgress;
        break;
      }
    }
  }

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    try {
      if (!mapInstanceRef.current) {
        const centerLat = (waypoints[0].lat + waypoints[waypoints.length - 1].lat) / 2;
        const centerLng = (waypoints[0].lng + waypoints[waypoints.length - 1].lng) / 2;

        const map = L.map(mapContainerRef.current, {
          center: [centerLat, centerLng],
          zoom: 6,
          zoomControl: interactive,
          scrollWheelZoom: false
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18,
          attribution: '&copy; OpenStreetMap & Mirsad'
        }).addTo(map);

        // Layer groups
        const coverageGroup = L.layerGroup().addTo(map);
        const camerasGroup = L.layerGroup().addTo(map);
        const stopsGroup = L.layerGroup().addTo(map);
        layersGroupRef.current = { coverage: coverageGroup, cameras: camerasGroup, stops: stopsGroup };

        // Draw highway route polyline
        const routeLatLngs = waypoints.map(w => [w.lat, w.lng] as [number, number]);
        const polyline = L.polyline(routeLatLngs, {
          color: '#ea580c', // Mirsad orange theme
          weight: 6,
          opacity: 0.85,
          lineJoin: 'round'
        }).addTo(map);

        map.fitBounds(polyline.getBounds(), { padding: [40, 40] });

        // Add Coverage Zones Overlays
        trip.coverageZones.forEach(cz => {
          const color = cz.status === 'no_coverage' || cz.status === 'dead_zone' ? '#dc2626' :
                        cz.status === 'weak' || cz.status === 'limited' ? '#eab308' : '#16a34a';

          L.circle([cz.center.lat, cz.center.lng], {
            color: color,
            fillColor: color,
            fillOpacity: 0.2,
            radius: 40000,
            dashArray: cz.status === 'no_coverage' ? '6, 6' : undefined
          }).addTo(coverageGroup).bindPopup(`
            <div class="text-stone-900 font-sans p-1">
              <div class="flex items-center gap-1.5 font-bold text-xs uppercase mb-1" style="color: ${color}">
                <span>📡</span> ${language === 'ar' ? cz.nameAr : cz.name}
              </div>
              <p class="text-xs text-stone-600">${language === 'ar' ? cz.descriptionAr : cz.description}</p>
              <div class="text-[10px] text-stone-400 mt-1 font-mono">
                KM ${cz.startKm} ➔ KM ${cz.endKm}
              </div>
            </div>
          `);
        });

        // Add Road Cameras
        if (trip.roadCameras) {
          trip.roadCameras.forEach(cam => {
            const iconSymbol = cam.type === 'speed_camera' ? '📷' :
                               cam.type === 'red_light_camera' ? '🚥' : '📹';

            const cameraIcon = L.divIcon({
              className: 'custom-camera-icon',
              html: `<div class="bg-stone-900 text-white rounded-lg p-1 shadow-lg border-2 border-orange-500 flex items-center justify-center w-7 h-7 text-xs font-black">${iconSymbol}</div>`,
              iconSize: [28, 28]
            });

            L.marker([cam.lat, cam.lng], { icon: cameraIcon })
              .addTo(camerasGroup)
              .bindPopup(`
                <div class="text-stone-900 font-sans p-1">
                  <div class="flex items-center gap-1 font-black text-xs text-stone-900 uppercase">
                    <span>${iconSymbol}</span> ${language === 'ar' ? cam.nameAr : cam.name}
                  </div>
                  <div class="text-xs font-bold text-orange-600 mt-1">
                    ${getTranslation(language, 'speedLimitLabel')}: ${cam.speedLimitKmH} KM/H
                  </div>
                  <div class="text-[10px] text-stone-500 font-mono mt-0.5">
                    KM ${cam.locationKm}
                  </div>
                </div>
              `);
          });
        }

        // Start & End markers
        const startWp = waypoints[0];
        const endWp = waypoints[waypoints.length - 1];

        const startIcon = L.divIcon({
          className: 'custom-icon',
          html: `<div class="bg-emerald-600 text-white rounded-full p-1.5 shadow-lg border-2 border-white flex items-center justify-center w-8 h-8 font-bold">🟢</div>`,
          iconSize: [32, 32]
        });

        const endIcon = L.divIcon({
          className: 'custom-icon',
          html: `<div class="bg-stone-900 text-white rounded-full p-1.5 shadow-lg border-2 border-white flex items-center justify-center w-8 h-8 font-bold">🏁</div>`,
          iconSize: [32, 32]
        });

        L.marker([startWp.lat, startWp.lng], { icon: startIcon })
          .addTo(map)
          .bindPopup(`<b>${language === 'ar' ? trip.originAr : trip.origin}</b>`);

        L.marker([endWp.lat, endWp.lng], { icon: endIcon })
          .addTo(map)
          .bindPopup(`<b>${language === 'ar' ? trip.destinationAr : trip.destination}</b>`);

        // Rest Stop & Mosque markers
        trip.stops.forEach(stop => {
          const isMosque = stop.type === 'mosque';
          const symbol = stop.type === 'fuel' ? '⛽' :
                         stop.type === 'rest_area' ? '☕' :
                         stop.type === 'restaurant' ? '🍽️' :
                         stop.type === 'mosque' ? '🕌' : '🛠️';

          const bgColor = isMosque ? 'bg-emerald-600' : 'bg-orange-600';

          const stopIcon = L.divIcon({
            className: 'custom-icon',
            html: `<div class="${bgColor} text-white rounded-full p-1 shadow-md border-2 border-white flex items-center justify-center w-7 h-7 text-xs font-bold">${symbol}</div>`,
            iconSize: [28, 28]
          });

          L.marker([stop.lat, stop.lng], { icon: stopIcon })
            .addTo(stopsGroup)
            .bindPopup(`
              <div class="text-stone-900 font-sans p-1">
                <strong class="text-stone-900 block text-sm">${language === 'ar' ? stop.nameAr : stop.name}</strong>
                <span class="text-xs ${isMosque ? 'text-emerald-800 bg-emerald-100' : 'text-orange-800 bg-orange-100'} px-2 py-0.5 rounded-full font-bold">
                  KM ${stop.distanceKm}
                </span>
                <p class="text-xs text-stone-600 mt-1">${language === 'ar' ? stop.recommendedReasonAr : stop.recommendedReason}</p>
              </div>
            `);
        });

        // Vehicle Marker
        const carIcon = L.divIcon({
          className: 'mirsad-car-marker',
          html: `<div class="bg-stone-900 text-white p-2 rounded-full shadow-2xl border-2 border-orange-500 text-base animate-pulse">🚗</div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 18]
        });

        vehicleMarkerRef.current = L.marker([currentLat, currentLng], { icon: carIcon })
          .addTo(map)
          .bindPopup(`<b>Mirsad Live GPS</b><br>${simulatedSpeedKmH} km/h`);

        mapInstanceRef.current = map;
        setMapLoaded(true);
      }
    } catch (e) {
      console.warn('Leaflet map error, switching to interactive SVG fallback mode', e);
      setFallbackMode(true);
    }
  }, []);

  // Sync layer visibilities
  useEffect(() => {
    if (layersGroupRef.current && mapInstanceRef.current) {
      const { coverage, cameras, stops } = layersGroupRef.current;
      const map = mapInstanceRef.current;

      if (showCoverage) { if (!map.hasLayer(coverage)) map.addLayer(coverage); }
      else { if (map.hasLayer(coverage)) map.removeLayer(coverage); }

      if (showCameras) { if (!map.hasLayer(cameras)) map.addLayer(cameras); }
      else { if (map.hasLayer(cameras)) map.removeLayer(cameras); }

      if (showStops) { if (!map.hasLayer(stops)) map.addLayer(stops); }
      else { if (map.hasLayer(stops)) map.removeLayer(stops); }
    }
  }, [showCoverage, showCameras, showStops]);

  // Update live vehicle position
  useEffect(() => {
    if (vehicleMarkerRef.current) {
      vehicleMarkerRef.current.setLatLng([currentLat, currentLng]);
      vehicleMarkerRef.current.getPopup()?.setContent(`
        <div class="text-center font-sans">
          <strong class="text-orange-600 text-xs uppercase block font-black">Mirsad Active Vehicle</strong>
          <span class="text-stone-900 text-sm font-black font-mono">${simulatedSpeedKmH} KM/H</span>
          <div class="text-[10px] text-stone-500 font-mono mt-0.5">${simulatedDistanceKm.toFixed(1)} / ${trip.totalDistanceKm} KM</div>
        </div>
      `);
    }
  }, [currentLat, currentLng, simulatedSpeedKmH, simulatedDistanceKm]);

  // Fallback interactive SVG route map if Leaflet fails in iframe
  if (fallbackMode) {
    const progressPercent = Math.min(100, Math.max(0, (simulatedDistanceKm / trip.totalDistanceKm) * 100));

    return (
      <div className="relative w-full h-80 sm:h-96 bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden p-4 flex flex-col justify-between shadow-md text-white">
        <div className="flex items-center justify-between text-xs text-stone-400 border-b border-stone-800 pb-2">
          <span className="flex items-center gap-1 text-orange-400 font-bold">
            <Navigation className="w-3.5 h-3.5" />
            {language === 'ar' ? trip.originAr : trip.origin}
          </span>
          <span className="font-mono text-stone-200 font-black">{simulatedDistanceKm.toFixed(0)} / {trip.totalDistanceKm} KM</span>
          <span className="flex items-center gap-1 text-stone-300 font-bold">
            <MapPin className="w-3.5 h-3.5 text-orange-500" />
            {language === 'ar' ? trip.destinationAr : trip.destination}
          </span>
        </div>

        {/* SVG Track */}
        <div className="relative my-auto py-8">
          <div className="relative w-full h-4 bg-stone-800 rounded-full overflow-hidden border border-stone-700">
            {/* Network Coverage Segments */}
            {trip.coverageZones.map(cz => {
              const startPct = (cz.startKm / trip.totalDistanceKm) * 100;
              const widthPct = ((cz.endKm - cz.startKm) / trip.totalDistanceKm) * 100;
              const bgColor = cz.status === 'no_coverage' ? 'bg-red-600/80' :
                              cz.status === 'weak' ? 'bg-amber-500/80' : 'bg-emerald-600/80';
              return (
                <div
                  key={cz.id}
                  className={`absolute top-0 bottom-0 ${bgColor}`}
                  style={{ left: `${startPct}%`, width: `${widthPct}%` }}
                  title={`${cz.name}: KM ${cz.startKm}-${cz.endKm}`}
                />
              );
            })}

            <div
              className="h-full bg-orange-500 transition-all duration-300 opacity-90 shadow-sm"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Vehicle position pointer */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300 z-20"
            style={{ left: `${progressPercent}%` }}
          >
            <div className="relative flex flex-col items-center">
              <div className="bg-stone-900 border-2 border-orange-500 text-white p-2 rounded-full shadow-2xl text-base animate-bounce">
                🚗
              </div>
              <span className="bg-stone-900 border border-orange-500 text-orange-400 text-[10px] font-black px-2 py-0.5 rounded-full mt-1 whitespace-nowrap shadow font-mono">
                {simulatedSpeedKmH} KM/H
              </span>
            </div>
          </div>

          {/* Road Camera nodes */}
          {showCameras && trip.roadCameras?.map(cam => {
            const posPercent = (cam.locationKm / trip.totalDistanceKm) * 100;
            return (
              <div
                key={cam.id}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-10"
                style={{ left: `${posPercent}%` }}
              >
                <div className="w-5 h-5 bg-stone-900 text-orange-400 border border-orange-500 rounded-md flex items-center justify-center text-[10px] font-bold shadow">
                  📷
                </div>
              </div>
            );
          })}

          {/* Rest stop nodes */}
          {showStops && trip.stops.map(stop => {
            const posPercent = (stop.distanceKm / trip.totalDistanceKm) * 100;
            return (
              <div
                key={stop.id}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center z-10"
                style={{ left: `${posPercent}%` }}
              >
                <div className="w-5 h-5 bg-orange-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow border border-white">
                  {stop.type === 'fuel' ? '⛽' : '☕'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] bg-stone-950 p-3 rounded-xl border border-stone-800">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> 🟢 Strong
            </span>
            <span className="flex items-center gap-1 text-amber-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> 🟡 Weak
            </span>
            <span className="flex items-center gap-1 text-red-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span> 🔴 No Network
            </span>
            <span className="flex items-center gap-1 text-stone-300 font-bold">
              📷 Camera
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-80 sm:h-96 md:h-[440px] rounded-2xl overflow-hidden border border-stone-200 shadow-sm bg-white">
      {/* Container for Leaflet map */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Top Floating Speed & Distance Banner */}
      <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-md border border-stone-200 text-xs px-3.5 py-2 rounded-xl text-stone-900 flex items-center gap-3 shadow-md">
        <div className="flex items-center gap-1.5 text-orange-600 font-black">
          <Navigation className="w-4 h-4 animate-pulse" />
          <span className="font-mono text-sm">{simulatedSpeedKmH} KM/H</span>
        </div>
        <div className="h-3 w-px bg-stone-200"></div>
        <div className="text-stone-800 font-mono font-bold">
          {simulatedDistanceKm.toFixed(0)} / {trip.totalDistanceKm} KM
        </div>
      </div>

      {/* Top Right Map Layer Toggles */}
      <div className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur-md border border-stone-200 p-1.5 rounded-xl flex items-center gap-1 shadow-md">
        <button
          onClick={() => setShowCoverage(!showCoverage)}
          className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
            showCoverage ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
          }`}
          title={getTranslation(language, 'layerCoverage')}
        >
          <Radio className="w-3 h-3 text-orange-500" />
          <span>📡 {language === 'ar' ? 'التغطية' : 'Coverage'}</span>
        </button>

        <button
          onClick={() => setShowCameras(!showCameras)}
          className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
            showCameras ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
          }`}
          title={getTranslation(language, 'layerCameras')}
        >
          <Camera className="w-3 h-3 text-orange-500" />
          <span>📷 {language === 'ar' ? 'الرادارات' : 'Cameras'}</span>
        </button>

        <button
          onClick={() => setShowStops(!showStops)}
          className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
            showStops ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
          }`}
          title={getTranslation(language, 'layerStops')}
        >
          <span>⛽ {language === 'ar' ? 'الاستراحات' : 'Stops'}</span>
        </button>
      </div>

      {/* Bottom Map Legend Bar */}
      <div className="absolute bottom-3 left-3 right-3 z-10 bg-white/95 backdrop-blur-md border border-stone-200 px-3.5 py-2 rounded-xl flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold text-stone-700 shadow-md">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-black uppercase text-stone-900">
            <Layers className="w-3.5 h-3.5 text-orange-600" />
            {getTranslation(language, 'legendTitle')}:
          </span>
          <span className="flex items-center gap-1 text-emerald-700 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span> 🟢 {getTranslation(language, 'strongCoverage')}
          </span>
          <span className="flex items-center gap-1 text-amber-700 font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span> 🟡 {getTranslation(language, 'weakCoverage')}
          </span>
          <span className="flex items-center gap-1 text-red-700 font-bold">
            <span className="w-2 h-2 rounded-full bg-red-600"></span> 🔴 {getTranslation(language, 'noCoverage')}
          </span>
          <span className="hidden sm:flex items-center gap-1 text-stone-800 font-bold">
            📷 {getTranslation(language, 'layerCameras')}
          </span>
        </div>
        <span className="text-stone-400 font-mono text-[9px] uppercase">Mirsad Active GIS</span>
      </div>
    </div>
  );
};


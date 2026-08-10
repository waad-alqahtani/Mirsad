import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { defaultTripMadinahRiyadh, alternativeDemoTrips, generateDynamicTripData } from './src/data/mockRoutes.js';
import { TripData, SmartAlert, RiskLevel } from './src/types.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory active trip state for MVP persistence
let currentActiveTrip: TripData = { ...defaultTripMadinahRiyadh };

// Initialize Gemini AI Client (Server-Side Only)
let aiClient: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
    console.log('[Mirsad Server] Gemini AI Engine initialized successfully.');
  } catch (err) {
    console.warn('[Mirsad Server] Gemini initialization notice:', err);
  }
}

// -------------------------------------------------------------
// REST API ENDPOINTS
// -------------------------------------------------------------

// 1. Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    system: 'Mirsad AI Smart Highway Engine',
    timestamp: new Date().toISOString()
  });
});

// 2. Get active trip
app.get('/api/trip', (_req, res) => {
  res.json(currentActiveTrip);
});

// 3. Plan a new trip
app.post('/api/plan-trip', (req, res) => {
  const { origin, destination, departureDate, departureTime } = req.body;

  const origStr = (origin || 'Madinah').toString();
  const destStr = (destination || 'Riyadh').toString();

  // Dynamically generate authentic route data for any city pair
  currentActiveTrip = generateDynamicTripData(
    origStr,
    destStr,
    departureDate || '2026-08-10',
    departureTime || '07:00'
  );

  res.json({
    success: true,
    message: 'Trip planned successfully',
    trip: currentActiveTrip
  });
});

// 4. Get route weather
app.get('/api/weather', (_req, res) => {
  res.json(currentActiveTrip.weatherConditions || []);
});

// 5. Get recommended rest stops
app.get('/api/stops', (_req, res) => {
  res.json(currentActiveTrip.stops || []);
});

// 6. Get coverage dead zones
app.get('/api/coverage', (_req, res) => {
  res.json(currentActiveTrip.coverageZones || []);
});

// 7. Get route waypoints
app.get('/api/route', (_req, res) => {
  res.json(currentActiveTrip.waypoints || []);
});

// 8. Mirsad Smart Engine: Analyze trip with AI / Smart Rules
app.post('/api/analyze-trip', async (req, res) => {
  const { currentSpeed, speedLimit, drivingDurationMinutes, temperatureC, coverageStatus, distanceKm } = req.body;

  const speedExceeded = currentSpeed && speedLimit && currentSpeed > speedLimit;
  const longDrive = drivingDurationMinutes && drivingDurationMinutes >= 120;
  const highTemp = temperatureC && temperatureC >= 42;
  const inDeadZone = coverageStatus === 'limited' || coverageStatus === 'dead_zone';

  let riskLevel: RiskLevel = 'low';
  let score = 20;

  if (speedExceeded) score += 30;
  if (longDrive) score += 25;
  if (highTemp) score += 15;
  if (inDeadZone) score += 20;

  if (score >= 65) riskLevel = 'high';
  else if (score >= 40) riskLevel = 'moderate';

  const generatedRecommendations = [];

  if (speedExceeded) {
    generatedRecommendations.push({
      id: 'rec-speed',
      title: 'Reduce Speed',
      titleAr: 'تخفيف السرعة',
      type: 'speed',
      reason: `Current speed (${currentSpeed} km/h) exceeds posted limit (${speedLimit} km/h). Slow down to avoid accidents and radar fines.`,
      reasonAr: `سرعتك الحالية (${currentSpeed} كم/س) تتجاوز الحد المسموح (${speedLimit} كم/س). يرجى الالتزام بالسرعة للحفاظ على سلامتك.`
    });
  }

  if (longDrive) {
    generatedRecommendations.push({
      id: 'rec-rest',
      title: 'Take a Rest Break',
      titleAr: 'أخذ قسط من الراحة',
      type: 'rest',
      reason: `You have been driving continuously for ${Math.floor(drivingDurationMinutes / 60)}h ${drivingDurationMinutes % 60}m. A 15-minute rest reduces driver fatigue significantly.`,
      reasonAr: `لقد قدت السيارة متواصلاً لمدة ${Math.floor(drivingDurationMinutes / 60)} ساعة و${drivingDurationMinutes % 60} دقيقة. أخذ راحة لمدة 15 دقيقة يقلل الإرهاق بنسبة كبيرة.`
    });
  }

  if (inDeadZone) {
    generatedRecommendations.push({
      id: 'rec-cov',
      title: 'Limited Coverage Ahead',
      titleAr: 'تغطية شبكة محدودة',
      type: 'coverage',
      reason: 'Cellular network signal is weak or unavailable in this desert stretch. GPS caching is active.',
      reasonAr: 'إشارة شبكة الجوال ضعيفة في هذا القطاع الصحراوي. الملاحة تعمل الملاحة بالخرائط المحفوظة.'
    });
  }

  // If Gemini AI is active, enhance the analysis with AI generation
  if (aiClient) {
    try {
      const prompt = `Analyze this road trip segment in Saudi Arabia:
Current Speed: ${currentSpeed || 120} km/h (Limit: ${speedLimit || 120} km/h)
Driving Duration: ${drivingDurationMinutes || 60} mins
Temperature: ${temperatureC || 38}°C
Network Coverage: ${coverageStatus || '4G'}
Distance Travelled: ${distanceKm || 100} km.

Provide 1 short safety summary sentence in English and 1 in Arabic. Keep it concise, helpful, and safety-focused.`;

      const response = await aiClient.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt
      });

      const aiText = response.text || '';
      return res.json({
        success: true,
        riskLevel,
        riskScore: score,
        aiAnalysisSummary: aiText,
        recommendations: generatedRecommendations,
        source: 'Mirsad Hybrid AI Engine'
      });
    } catch (err) {
      console.warn('[Mirsad Server] Gemini API call fallback to rule engine:', err);
    }
  }

  // Rule engine fallback response
  return res.json({
    success: true,
    riskLevel,
    riskScore: score,
    aiAnalysisSummary: 'Mirsad Smart Engine monitored trip metrics. Optimal driving parameters detected.',
    recommendations: generatedRecommendations,
    source: 'Mirsad Smart Engine'
  });
});

// 9. Get active alerts
app.get('/api/alerts', (req, res) => {
  const currentSpeed = Number(req.query.speed) || 120;
  const speedLimit = Number(req.query.limit) || 120;
  const distanceKm = Number(req.query.distance) || 0;
  const drivingMinutes = Number(req.query.duration) || 0;

  const alerts: SmartAlert[] = [];

  if (currentSpeed > speedLimit) {
    alerts.push({
      id: 'alert-speed-1',
      type: 'speed',
      severity: 'warning',
      title: 'Speed Limit Exceeded',
      titleAr: '⚠️ تجاوز السرعة المحددة!',
      message: `Your current speed (${currentSpeed} km/h) exceeds the posted speed limit (${speedLimit} km/h).`,
      messageAr: `سرعتك الحالية (${currentSpeed} كم/س) تتجاوز الحد المسموح (${speedLimit} كم/س).`,
      timestamp: new Date().toLocaleTimeString(),
      active: true,
      actionRequired: 'Slow down to speed limit',
      actionRequiredAr: 'خفّض السرعة إلى الحد المسموح'
    });
  }

  if (distanceKm >= 220 && distanceKm <= 310) {
    alerts.push({
      id: 'alert-cov-1',
      type: 'coverage',
      severity: 'info',
      title: 'Limited Cellular Coverage',
      titleAr: '📡 تغطية شبكة محدودة',
      message: 'You are currently driving through a network dead zone. Offline GPS caching is active.',
      messageAr: 'أنت حالياً داخل منطقة بدون تغطية شبكة. الملاحة متواصلة بالخرائط المحفوظة.',
      timestamp: new Date().toLocaleTimeString(),
      active: true
    });
  } else if (distanceKm >= 210 && distanceKm < 220) {
    alerts.push({
      id: 'alert-cov-approach',
      type: 'coverage',
      severity: 'info',
      title: 'Approaching Network Dead Zone',
      titleAr: '📡 اقتراب منطقة ضعيفة التغطية',
      message: 'You will enter an area with limited network coverage in approximately 8 km.',
      messageAr: 'ستدخل منطقة ذات تغطية شبكة محدودة خلال 8 كم تقريباً.',
      timestamp: new Date().toLocaleTimeString(),
      active: true
    });
  }

  if (drivingMinutes >= 120) {
    alerts.push({
      id: 'alert-rest-1',
      type: 'rest',
      severity: 'warning',
      title: 'Time for a Rest Break',
      titleAr: '☕ حان وقت الاستراحة',
      message: `You have been driving for ${Math.floor(drivingMinutes / 60)}h ${drivingMinutes % 60}m. Consider taking a short rest.`,
      messageAr: `لقد قدت السيارة لأكثر من ${Math.floor(drivingMinutes / 60)} ساعة و${drivingMinutes % 60} دقيقة. يُنصح بأخذ قسط من الراحة.`,
      timestamp: new Date().toLocaleTimeString(),
      active: true,
      actionRequired: 'Pull over at next rest area',
      actionRequiredAr: 'التوقف في الاستراحة القادمة'
    });
  }

  res.json(alerts);
});

// -------------------------------------------------------------
// VITE / STATIC SERVER SETUP
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Mirsad Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

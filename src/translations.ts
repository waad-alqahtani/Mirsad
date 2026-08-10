import { Language } from './types';

export const translations = {
  en: {
    appName: 'Mirsad',
    tagline: 'Go farther. Stay aware.',
    subTagline: 'AI-powered smart road trip assistant with proactive safety, coverage warnings, and intelligent rest planning.',
    
    // Nav tabs
    navPlanner: 'Trip Planner',
    navOverview: 'Trip Overview',
    navDetails: 'Route Details',
    navStops: 'Rest Stops',
    navSimulation: 'Live Drive',
    navSummary: 'Trip Summary',

    // Planner Screen
    startLocation: 'Starting Location',
    destination: 'Destination',
    departureDate: 'Departure Date',
    departureTime: 'Departure Time',
    planTripBtn: 'Plan My Trip',
    quickDemoTrip: 'Popular Long-Distance Routes',
    madinahToRiyadh: 'Madinah ➔ Riyadh (840 km)',
    jeddahToDammam: 'Jeddah ➔ Dammam (1,280 km)',
    makkahToTabuk: 'Makkah ➔ Tabuk (1,020 km)',
    riyadhToAbha: 'Riyadh ➔ Abha (950 km)',

    // Trip Overview
    totalDistance: 'Total Distance',
    estimatedDuration: 'Est. Travel Time',
    expectedArrival: 'Expected Arrival',
    recommendedStopsCount: 'Recommended Stops',
    riskLevel: 'Risk Level',
    lowRisk: 'Low Risk',
    moderateRisk: 'Moderate Risk',
    highRisk: 'High Risk',
    safe: 'Safe',
    attention: 'Attention',
    warning: 'Warning',
    tripSummaryTitle: 'Trip Summary',
    startDriveSim: 'Start Live Trip Simulation',

    // Route Details
    routeDetailsTitle: 'Route & Environmental Conditions',
    currentSpeedLimit: 'Speed Limit',
    currentSpeed: 'Current Speed',
    roadConditions: 'Road Conditions',
    weather: 'Weather',
    temperature: 'Temperature',
    networkCoverage: 'Network Coverage',
    riskScoreExplanation: 'Risk Score Breakdown',

    // Rest Stops
    stopsTitle: 'Recommended Rest Stops & Mosques',
    filterAll: 'All Stops',
    filterFuel: 'Fuel ⛽',
    filterRest: 'Rest Areas ☕',
    filterFood: 'Restaurants 🍽️',
    filterServices: 'Services 🛠️',
    filterMosque: 'Mosques & Prayer 🕌',
    prayerTimesTitle: 'Highway Prayer Stops & Times',
    addStop: 'Add Stop',
    addedStop: 'Added to Route ✓',
    distanceAway: 'away',
    etaLabel: 'ETA',
    whyRecommended: 'Why Recommended',

    // Live Simulation
    liveSimTitle: 'Live Highway Trip Monitor',
    simSpeedLabel: 'Simulation Speed',
    pauseSim: 'Pause Simulation',
    resumeSim: 'Resume Driving',
    resetSim: 'Reset Journey',
    accelerateSpeed: '+10 km/h',
    decelerateSpeed: '-10 km/h',
    remainingDistance: 'Remaining Distance',
    remainingTime: 'Remaining Time',
    drivingDuration: 'Driving Time',
    nextStop: 'Next Recommended Stop',
    coverageStatus: 'Cellular Signal',
    lastKnownLocation: 'Last Known Location',
    finishTrip: 'Finish Journey & View Analytics',

    // Coverage & Cameras
    strongCoverage: 'Strong Coverage',
    weakCoverage: 'Weak Coverage',
    noCoverage: 'No Network Coverage',
    weakCoverageAhead: 'Weak Coverage Ahead',
    noCoverageAhead: 'No Coverage Zone Ahead',
    enteringAreaIn: 'You will enter an area with limited network coverage in approximately',
    currentlyInNoCoverage: 'You are currently in an area without network coverage.',
    lastRecordedGps: 'Last Recorded GPS',

    // Road Cameras
    speedCameraAhead: 'Speed Camera Ahead',
    redLightCameraAhead: 'Red Light Camera Ahead',
    trafficCameraAhead: 'Traffic Monitoring Camera Ahead',
    cameraDistance: 'Camera distance',
    speedLimitLabel: 'Speed limit',

    // Speed Limit Change Alerts
    speedLimitChangingTitle: 'Speed Limit Changing',
    speedLimitChangingMsg: 'The speed limit will change from',
    newSpeedLimitTitle: 'New Speed Limit',
    newSpeedLimitMsg: 'Current speed limit',
    speedWarningTitle: 'Speed Warning',
    speedWarningMsg: 'Your speed is',

    // Map Legend & Layers
    mapLayers: 'Map Layers',
    legendTitle: 'Map Legend',
    layerRoute: 'Highway Route',
    layerCoverage: 'Network Coverage Zones',
    layerCameras: 'Road Cameras',
    layerStops: 'Rest Stops',
    layerVehicle: 'Current Vehicle',

    // Unified Engine Recommendation
    mirsadEngineTitle: 'Mirsad Recommendation',

    // Alerts
    speedAlertTitle: 'Speed Limit Exceeded!',
    speedAlertMessage: 'Your current speed exceeds the posted speed limit on this stretch of highway.',
    coverageAlertTitle: 'Approaching Network Dead Zone',
    coverageAlertMessage: 'You will enter an area with limited network coverage in approximately 8 km.',
    inCoverageDeadZoneTitle: 'Limited Cellular Coverage',
    inCoverageDeadZoneMessage: 'You are currently driving through a known network dead zone. Navigation continues using cached offline maps.',
    restAlertTitle: 'Time for a Rest Break',
    restAlertMessage: 'You have been driving continuously for over 2 hours. Consider taking a short break at the next stop.',
    dismissAlert: 'Acknowledge',

    // Summary Screen
    summaryTitle: 'Trip Completion & Safety Report',
    avgSpeed: 'Average Speed',
    totalStopsMade: 'Stops Made',
    speedWarningsTriggered: 'Speed Limit Warnings',
    coverageWarningsTriggered: 'Coverage Dead Zone Alerts',
    overallRiskRating: 'Overall Trip Risk',
    aiInsightsTitle: 'Mirsad Smart Engine AI Analysis',
    planNewTrip: 'Plan Another Trip',

    // Status Badges
    statusGood: '🟢 Safe / Normal',
    statusAttention: '🟡 Attention Needed',
    statusDanger: '🔴 Warning / Danger',

    // Languages
    english: 'English',
    arabic: 'العربية'
  },
  ar: {
    appName: 'مرصاد',
    tagline: 'سافر أبعد. وابقَ على دراية.',
    subTagline: 'مساعد ذكي للرحلات الطويلة بالذكاء الاصطناعي مع تنبيهات السلامة المبكرة، وتغطية شبكة الجوال، واستراحات الطريق.',
    
    // Nav tabs
    navPlanner: 'مخطط الرحلة',
    navOverview: 'نظرة عامة',
    navDetails: 'تفاصيل الطريق',
    navStops: 'استراحات الطريق',
    navSimulation: 'محاكاة القيادة',
    navSummary: 'ملخص الرحلة',

    // Planner Screen
    startLocation: 'نقطة الانطلاق',
    destination: 'الوجهة',
    departureDate: 'تاريخ المغادرة',
    departureTime: 'وقت المغادرة',
    planTripBtn: 'خطط لرحلتي',
    quickDemoTrip: 'مسارات طويلة شائعة',
    madinahToRiyadh: 'المدينة المنورة ➔ الرياض (840 كم)',
    jeddahToDammam: 'جدة ➔ الدمام (1,280 كم)',
    makkahToTabuk: 'مكة المكرمة ➔ تبوك (1,020 كم)',
    riyadhToAbha: 'الرياض ➔ أبها (950 كم)',

    // Trip Overview
    totalDistance: 'إجمالي المسافة',
    estimatedDuration: 'الزمن التقديري',
    expectedArrival: 'وقت الوصول المتوقع',
    recommendedStopsCount: 'الاستراحات المقترحة',
    riskLevel: 'مستوى الخطورة',
    lowRisk: 'منخفض الخطورة',
    moderateRisk: 'متوسط الخطورة',
    highRisk: 'عالي الخطورة',
    safe: 'آمن',
    attention: 'انتباه',
    warning: 'تحذير',
    tripSummaryTitle: 'بطاقة ملخص الرحلة',
    startDriveSim: 'بدء محاكاة القيادة الحية',

    // Route Details
    routeDetailsTitle: 'تفاصيل الطريق والظروف البيئية',
    currentSpeedLimit: 'السرعة النظامية',
    currentSpeed: 'السرعة الحالية',
    roadConditions: 'حالة الطريق',
    weather: 'الطقس',
    temperature: 'درجة الحرارة',
    networkCoverage: 'تغطية الشبكة',
    riskScoreExplanation: 'تحليل مقياس مخاطر مرصاد',

    // Rest Stops
    stopsTitle: 'الاستراحات والمساجد المقترحة على الطريق',
    filterAll: 'الكل',
    filterFuel: 'محطات وقود ⛽',
    filterRest: 'استراحات ☕',
    filterFood: 'مطاعم 🍽️',
    filterServices: 'خدمات وصيانة 🛠️',
    filterMosque: 'المساجد والمصليات 🕌',
    prayerTimesTitle: 'أوقات الصلاة والمساجد الموصى بها على الطريق',
    addStop: 'إضافة الاستراحة',
    addedStop: 'تمت الإضافة للمسار ✓',
    distanceAway: 'تبعد',
    etaLabel: 'وقت الوصول',
    whyRecommended: 'سبب التوصية',

    // Live Simulation
    liveSimTitle: 'مراقب القيادة المباشر على الطريق السريع',
    simSpeedLabel: 'سرعة المحاكاة',
    pauseSim: 'إيقاف المحاكاة مؤقتاً',
    resumeSim: 'استئناف القيادة',
    resetSim: 'إعادة ضبط الرحلة',
    accelerateSpeed: '+10 كم/س',
    decelerateSpeed: '-10 كم/س',
    remainingDistance: 'المسافة المتبقية',
    remainingTime: 'الوقت المتبقي',
    drivingDuration: 'مدة القيادة المتواصلة',
    nextStop: 'الاستراحة القادمة',
    coverageStatus: 'إشارة شبكة الجوال',
    lastKnownLocation: 'آخر موقع معروف',
    finishTrip: 'إنهاء الرحلة واستعراض التقرير',

    // Coverage & Cameras
    strongCoverage: 'تغطية قوية',
    weakCoverage: 'تغطية ضعيفة',
    noCoverage: 'بدون تغطية شبكة',
    weakCoverageAhead: 'تغطية ضعيفة قادمة',
    noCoverageAhead: 'منطقة انقطاع تغطية قادمة',
    enteringAreaIn: 'ستدخل منطقة ذات تغطية محدودة خلال',
    currentlyInNoCoverage: 'أنت حالياً داخل منطقة بدون تغطية شبكة.',
    lastRecordedGps: 'آخر موقع GPS مسجل',

    // Road Cameras
    speedCameraAhead: 'رادار سرعة قادم',
    redLightCameraAhead: 'كاميرا إشارة قادمة',
    trafficCameraAhead: 'كاميرا مراقبة حركة المرور',
    cameraDistance: 'مسافة الكاميرا',
    speedLimitLabel: 'السرعة المحددة',

    // Speed Limit Change Alerts
    speedLimitChangingTitle: 'تغير السرعة المحددة',
    speedLimitChangingMsg: 'ستتغير السرعة المحددة من',
    newSpeedLimitTitle: 'السرعة المحددة الجديدة',
    newSpeedLimitMsg: 'السرعة المحددة الحالية',
    speedWarningTitle: 'تحذير تجاوز السرعة',
    speedWarningMsg: 'سرعتك الحالية هي',

    // Map Legend & Layers
    mapLayers: 'طبقات الخريطة',
    legendTitle: 'دليل الخريطة',
    layerRoute: 'مسار الطريق السريع',
    layerCoverage: 'مناطق تغطية الشبكة',
    layerCameras: 'كاميرات ورادارات الطريق',
    layerStops: 'استراحات الطريق',
    layerVehicle: 'موقع المركبة الحالية',

    // Unified Engine Recommendation
    mirsadEngineTitle: 'توصية مرصاد الذكية',

    // Alerts
    speedAlertTitle: '⚠️ تجاوز السرعة المحددة!',
    speedAlertMessage: 'سرعتك الحالية تتجاوز السرعة المحددة على هذا الطريق السريع. يرجى تخفيف السرعة فوراً.',
    coverageAlertTitle: '📡 اقتراب منطقة ضعيفة التغطية',
    coverageAlertMessage: 'ستدخل منطقة ذات تغطية شبكة محدودة خلال 8 كم تقريباً.',
    inCoverageDeadZoneTitle: '📡 تغطية شبكة محدودة',
    inCoverageDeadZoneMessage: 'أنت حالياً داخل منطقة بدون تغطية شبكة. تستمر الملاحة عبر الخرائط المحفوظة.',
    restAlertTitle: '☕ حان وقت الاستراحة',
    restAlertMessage: 'لقد قدت السيارة متواصلاً لأكثر من ساعتين. يُنصح بأخذ قسط من الراحة في التوقف القادم.',
    dismissAlert: 'فهمت ذلك',

    // Summary Screen
    summaryTitle: 'تقرير السلامة وملخص إنجاز الرحلة',
    avgSpeed: 'متوسط السرعة',
    totalStopsMade: 'عدد التوقفات',
    speedWarningsTriggered: 'تنبيهات تجاوز السرعة',
    coverageWarningsTriggered: 'تنبيهات انقطاع التغطية',
    overallRiskRating: 'التقييم العام لمخاطر الرحلة',
    aiInsightsTitle: 'تحليل محرك مرصاد الذكي (AI Engine)',
    planNewTrip: 'التخطيط لرحلة جديدة',

    // Status Badges
    statusGood: '🟢 آمن / طبيعي',
    statusAttention: '🟡 يتطلب الانتباه',
    statusDanger: '🔴 تحذير / خطورة',

    // Languages
    english: 'English',
    arabic: 'العربية'
  }
};

export function getTranslation(lang: Language, key: keyof typeof translations['en']): string {
  return translations[lang][key] || translations['en'][key] || key;
}

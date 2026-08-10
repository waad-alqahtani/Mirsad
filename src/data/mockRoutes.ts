import { TripData } from '../types';

export const defaultTripMadinahRiyadh: TripData = {
  id: 'madinah-riyadh-01',
  origin: 'Madinah Al Munawwarah',
  originAr: 'المدينة المنورة',
  destination: 'Riyadh',
  destinationAr: 'الرياض',
  departureDate: '2026-08-10',
  departureTime: '06:00',
  totalDistanceKm: 840,
  estimatedDurationHours: 8,
  estimatedDurationMinutes: 15,
  expectedArrivalTime: '14:15',
  waypoints: [
    {
      name: 'Madinah City Limits',
      distanceFromStartKm: 0,
      speedLimitKmH: 120,
      weather: 'Sunny',
      temperatureC: 36,
      coverageStatus: 'strong',
      riskLevel: 'low',
      lat: 24.4672,
      lng: 39.6112
    },
    {
      name: 'Al Hanakiyah Express',
      distanceFromStartKm: 110,
      speedLimitKmH: 140,
      weather: 'Clear / Hot',
      temperatureC: 39,
      coverageStatus: 'strong',
      riskLevel: 'low',
      lat: 24.8465,
      lng: 40.5054
    },
    {
      name: 'Nuqrah Desert Corridor',
      distanceFromStartKm: 220,
      speedLimitKmH: 100,
      weather: 'High Heat / Dust Flares',
      temperatureC: 43,
      coverageStatus: 'weak',
      riskLevel: 'moderate',
      lat: 25.2011,
      lng: 41.3821
    },
    {
      name: 'Nuqrah Dead Zone Core',
      distanceFromStartKm: 270,
      speedLimitKmH: 80,
      weather: 'High Heat / Dust Flares',
      temperatureC: 44,
      coverageStatus: 'no_coverage',
      riskLevel: 'high',
      lat: 25.4011,
      lng: 41.6821
    },
    {
      name: 'Al Qassim Junction (Buraidah)',
      distanceFromStartKm: 470,
      speedLimitKmH: 120,
      weather: 'Sunny',
      temperatureC: 41,
      coverageStatus: 'strong',
      riskLevel: 'low',
      lat: 26.326,
      lng: 43.975
    },
    {
      name: 'Al Majmaah Expressway',
      distanceFromStartKm: 660,
      speedLimitKmH: 140,
      weather: 'Clear',
      temperatureC: 40,
      coverageStatus: 'strong',
      riskLevel: 'low',
      lat: 25.904,
      lng: 45.342
    },
    {
      name: 'Riyadh Entrance (Tuwaiq Gate)',
      distanceFromStartKm: 840,
      speedLimitKmH: 100,
      weather: 'Warm',
      temperatureC: 38,
      coverageStatus: 'strong',
      riskLevel: 'low',
      lat: 24.7136,
      lng: 46.6753
    }
  ],
  roadCameras: [
    {
      id: 'cam-1',
      name: 'Madinah Highway Saher Fixed Camera',
      nameAr: 'رادار ساهر - طريق المدينة الخروج',
      type: 'speed_camera',
      locationKm: 45,
      speedLimitKmH: 120,
      lat: 24.621,
      lng: 40.012
    },
    {
      id: 'cam-2',
      name: 'Al Hanakiyah Express Speed Radar',
      nameAr: 'رادار السرعة - الحناكية',
      type: 'speed_camera',
      locationKm: 180,
      speedLimitKmH: 140,
      lat: 25.021,
      lng: 40.912
    },
    {
      id: 'cam-3',
      name: 'Nuqrah Desert Curve Monitor',
      nameAr: 'كاميرا مراقبة المرور - منحنى النقرة',
      type: 'traffic_camera',
      locationKm: 265,
      speedLimitKmH: 80,
      lat: 25.391,
      lng: 41.652
    },
    {
      id: 'cam-4',
      name: 'Buraidah Expressway Saher Radar',
      nameAr: 'رادار ساهر - طريق بريدة السريع',
      type: 'speed_camera',
      locationKm: 450,
      speedLimitKmH: 120,
      lat: 26.251,
      lng: 43.812
    },
    {
      id: 'cam-5',
      name: 'Al Majmaah Toll Gate Radar',
      nameAr: 'كاميرا إشارة ورادار - بوابة المجمعة',
      type: 'red_light_camera',
      locationKm: 650,
      speedLimitKmH: 140,
      lat: 25.881,
      lng: 45.302
    }
  ],
  stops: [
    {
      id: 'stop-1',
      name: 'SASCO Palm - Al Hanakiyah',
      nameAr: 'ساسكو بلم - الحناكية',
      type: 'fuel',
      distanceKm: 115,
      eta: '07:10',
      rating: 4.6,
      facilities: ['24/7 Fuel', 'EV Charger', 'Coffee Shop', 'Air-Conditioned Mosque', 'Clean Restrooms & Wudu'],
      recommendedReason: 'First optimal fuel, mosque, and coffee checkpoint after exiting Madinah region.',
      recommendedReasonAr: 'أول نقطة تزويد بالوقود واستراحة قهوة ومسجد ممتاز بعد الخروج من منطقة المدينة المنورة.',
      lat: 24.851,
      lng: 40.512,
      hasMosque: true,
      prayerName: 'Morning Rest',
      prayerNameAr: 'استراحة وإفطار'
    },
    {
      id: 'stop-mosque-1',
      name: 'Al Hanakiyah Grand Highway Mosque',
      nameAr: 'جامع الحناكية الكبير - طريق المدينة',
      type: 'mosque',
      distanceKm: 118,
      eta: '07:15',
      rating: 4.9,
      facilities: ['Spacious Air-Conditioned Prayer Hall', 'Dedicated Women Prayer Area', 'Modern Ablution & Wudu', 'Wheelchair Accessible', 'Spacious Parking'],
      recommendedReason: 'Clean and spacious highway mosque with air-conditioned prayer hall and full accessibility.',
      recommendedReasonAr: 'جامع طريق حديث ومكيف بالكامل يحتوي على مصلى واسع للنساء ومواضئ حديثة ومهيأ لذوي الإعاقة.',
      lat: 24.858,
      lng: 40.521,
      hasMosque: true,
      prayerName: 'Duha Prayer',
      prayerNameAr: 'صلاة الضُحى'
    },
    {
      id: 'stop-2',
      name: 'Al Nabhania Rest Oasis & Musalla',
      nameAr: 'استراحة ومصلى النبهانية المتكاملة',
      type: 'rest_area',
      distanceKm: 280,
      eta: '08:45',
      rating: 4.5,
      facilities: ['Air-Conditioned Musalla', 'Shaded Rest Area', 'Air Conditioned Lounge', 'Snack Bar', 'Tire Repair'],
      recommendedReason: 'Recommended break interval: You will have been driving for 2h 45m. Recharge and pray before entering the low-coverage zone.',
      recommendedReasonAr: 'توقف موصى به للراحة والصلاة بعد قيادة متواصلة لمدة ساعتين و45 دقيقة قبل الدخول في المنطقة ضعيفة التغطية.',
      lat: 25.421,
      lng: 41.712,
      hasMosque: true
    },
    {
      id: 'stop-mosque-2',
      name: 'Nuqrah Desert Musalla & Safety Haven',
      nameAr: 'مصلى ومستراح صحراء النقرة',
      type: 'mosque',
      distanceKm: 275,
      eta: '08:40',
      rating: 4.8,
      facilities: ['Air-conditioned Musalla', 'Women Section', 'Clean Water & Wudu', 'Emergency Call Phone'],
      recommendedReason: 'Desert highway prayer station positioned right before the 80km zero-coverage zone.',
      recommendedReasonAr: 'مصلى ومحطة راحة صحراوية مجهزة قبل الدخول مباشرة في قطاع انقطاع التغطية لمسافة 80 كم.',
      lat: 25.405,
      lng: 41.698,
      hasMosque: true
    },
    {
      id: 'stop-3',
      name: 'Al Qassim Highway Services & Grand Mosque',
      nameAr: 'مجمع خدمات وجامع طريق القصيم الكبير',
      type: 'restaurant',
      distanceKm: 475,
      eta: '12:15',
      rating: 4.9,
      facilities: ['Grand Mosque (500+ capacity)', 'Dhuhr & Asr Congregational Prayer', 'Traditional Dining', 'Supermarket', 'Playground', 'Clean Restrooms'],
      recommendedReason: 'Ideal mid-trip Dhuhr prayer stop, lunch break, and vehicle inspection area.',
      recommendedReasonAr: 'محطة أداء صلاة الظهر والعصر جمعاً وقصراً وتناول وجبة الغداء وفحص المركبة في منتصف الطريق.',
      lat: 26.331,
      lng: 43.985,
      hasMosque: true,
      prayerName: 'Dhuhr & Asr Prayer',
      prayerNameAr: 'صلاة الظهر والعصر (جمع وقصر)',
      prayerTime: '12:18 PM'
    },
    {
      id: 'stop-mosque-3',
      name: 'Al Majmaah Highway Central Mosque',
      nameAr: 'جامع المجمعة السريع - طريق الرياض',
      type: 'mosque',
      distanceKm: 665,
      eta: '14:00',
      rating: 4.8,
      facilities: ['Air-Conditioned Central Mosque', 'Separate Women Section', 'High Capacity Wudu Area', 'Shaded Parking'],
      recommendedReason: 'Convenient highway mosque for afternoon prayer and rest before final leg to Riyadh.',
      recommendedReasonAr: 'جامع طريق رئيسي مكيف ومجهز بالكامل للراحة والصلاة قبل المرحلة الأخيرة للرياض.',
      lat: 25.898,
      lng: 45.328,
      hasMosque: true,
      prayerName: 'Asr Prayer',
      prayerNameAr: 'صلاة العصر',
      prayerTime: '03:42 PM'
    },
    {
      id: 'stop-4',
      name: 'Tuwaiq Highway Services',
      nameAr: 'خدمات وطريق طويق السريع',
      type: 'services',
      distanceKm: 670,
      eta: '14:10',
      rating: 4.5,
      facilities: ['Fuel', 'Mosque', 'Tire Workshop', 'Coffee Shop', 'Atmosphere Lounge'],
      recommendedReason: 'Final quick fuel stretch and prayer stop before entering Riyadh city traffic.',
      recommendedReasonAr: 'استراحة سريعة لأداء الصلاة والوقود قبل دخول زحام الرياض وتحديث بيانات الوصول.',
      lat: 25.912,
      lng: 45.351,
      hasMosque: true
    }
  ],
  prayerTimesList: [
    { name: 'Dhuhr', nameAr: 'الظهر', time: '12:18 PM', locationKm: 470 },
    { name: 'Asr', nameAr: 'العصر', time: '03:42 PM', locationKm: 665 },
    { name: 'Maghrib', nameAr: 'المغرب', time: '06:48 PM', locationKm: 840 }
  ],
  coverageZones: [
    {
      id: 'cz-1',
      name: 'Madinah - Al Hanakiyah Corridor',
      nameAr: 'قطاع المدينة - الحناكية',
      startKm: 0,
      endKm: 200,
      status: 'strong',
      description: 'Strong 5G coverage across major telecom operators.',
      descriptionAr: 'تغطية 5G ممتازة وقوية لجميع الشبكات.',
      center: { lat: 24.65, lng: 40.05 }
    },
    {
      id: 'cz-2',
      name: 'Nuqrah Approach (Weak Signal)',
      nameAr: 'مشارف النقرة (تغطية ضعيفة)',
      startKm: 200,
      endKm: 240,
      status: 'weak',
      description: 'Weak cellular signal ahead. Streaming & cloud calls may degrade.',
      descriptionAr: 'إشارة جوال ضعيفة. يوصى بتنزيل الخرائط أوفلاين.',
      center: { lat: 25.15, lng: 41.25 }
    },
    {
      id: 'cz-3',
      name: 'Nuqrah Desert Pass (No Coverage Zone)',
      nameAr: 'ممر صحراء النقرة (منطقة انقطاع التغطية)',
      startKm: 240,
      endKm: 320,
      status: 'no_coverage',
      description: 'Zero cellular network coverage for 80 km. Offline navigation mode active.',
      descriptionAr: 'انقطاع تام لشبكة الجوال لمسافة 80 كم. تعمل الخرائط أوفلاين.',
      center: { lat: 25.41, lng: 41.69 }
    },
    {
      id: 'cz-4',
      name: 'Al Qassim to Riyadh Highway Corridor',
      nameAr: 'قطاع طريق القصيم - الرياض',
      startKm: 320,
      endKm: 840,
      status: 'strong',
      description: 'High-speed 5G network coverage restored up to Riyadh.',
      descriptionAr: 'تغطية 5G عالية السرعة ومستمرة حتى الرياض.',
      center: { lat: 25.5, lng: 44.5 }
    }
  ],
  weatherConditions: [
    {
      location: 'Madinah',
      locationAr: 'المدينة المنورة',
      temperatureC: 36,
      condition: 'Sunny & Clear',
      conditionAr: 'مشمس وصافٍ',
      windSpeedKmH: 14,
      humidity: 22,
      visibilityKm: 10
    },
    {
      location: 'Nuqrah Desert Segment',
      locationAr: 'قطاع صحراء النقرة',
      temperatureC: 43,
      condition: 'Extreme Heat & Side Winds',
      conditionAr: 'حرارة مرتفعة ورياح جانبية',
      windSpeedKmH: 28,
      humidity: 12,
      visibilityKm: 8,
      warning: 'High road surface temperature. Check tire pressure!',
      warningAr: 'درجة حرارة سطح الأسفلت مرتفعة جداً. افحص ضغط الإطارات!'
    },
    {
      location: 'Riyadh Province Entry',
      locationAr: 'مشارف منطقة الرياض',
      temperatureC: 38,
      condition: 'Clear Sky',
      conditionAr: 'سماء صافية',
      windSpeedKmH: 16,
      humidity: 18,
      visibilityKm: 10
    }
  ],
  riskScore: {
    level: 'moderate',
    scoreNumber: 48,
    title: 'Moderate Trip Risk Detected',
    titleAr: 'مستوى خطورة متوسط للرحلة',
    explanation: 'High desert ambient heat (43°C) combined with speed limit changes (140 ➔ 100 ➔ 80 km/h), speed cameras, and an 80 km network dead zone require active awareness.',
    explanationAr: 'الحرارة العالية (43°م) وتغير السرعات المسموحة (140 ➔ 100 ➔ 80 كم/س) والرادارات ومنطقة انقطاع الشبكة (80 كم) تتطلب متابعة متيقظة.',
    factors: [
      {
        factor: 'Variable Speed Zones & Saher Cameras',
        factorAr: 'تغير حدود السرعة ورادارات ساهر',
        impact: 'medium',
        description: 'Speed drops from 140 km/h to 80 km/h around Nuqrah desert curves monitored by speed cameras.',
        descriptionAr: 'انخفاض السرعة من 140 كم/س إلى 80 كم/س في منحنيات النقرة مغطى بكاميرات المراقبة.'
      },
      {
        factor: 'Network Dead Zone (80 km)',
        factorAr: 'منطقة انقطاع الشبكة (80 كم)',
        impact: 'medium',
        description: 'Complete cellular signal drop between KM 240 and KM 320.',
        descriptionAr: 'انقطاع تام للإشارة بين الكيلو 240 والكيلو 320.'
      },
      {
        factor: 'Long Continuous Drive (8h+)',
        factorAr: 'قيادة لمسافة طويلة (أكثر من 8 ساعات)',
        impact: 'high',
        description: 'Driver fatigue risk requires scheduled 15-minute breaks.',
        descriptionAr: 'خطر إرهاق السائق يتطلب توقفين على الأقل للراحة.'
      }
    ]
  },
  smartRecommendations: [
    {
      id: 'rec-1',
      title: 'Speed Limit Drop & No Coverage Alert Ahead',
      titleAr: 'تخفيف السرعة وانقطاع التغطية القادم',
      type: 'speed',
      reason: 'A speed limit reduction to 80 km/h and no-coverage dead zone are ahead in Nuqrah. Reduce speed and prepare for offline mode.',
      reasonAr: 'انخفاض السرعة إلى 80 كم/س ومنطقة انقطاع شبكة قادمة في النقرة. يرجى تخفيف السرعة والاستعداد للخرائط أوفلاين.',
      locationKm: 240,
      actionLabel: 'View Speed Zone',
      actionLabelAr: 'عرض منطقة السرعة'
    },
    {
      id: 'rec-2',
      title: 'Scheduled Break at 280 km',
      titleAr: 'استراحة مجدولة عند الكيلو 280',
      type: 'rest',
      reason: 'You will have been driving for over 2.5 hours continuous. Take a 15-minute break at Al Nabhania Rest Area.',
      reasonAr: 'ستكون قد قمت بالقيادة لأكثر من ساعتين ونصف متواصلة. خذ استراحة لمدة 15 دقيقة في استراحة النبهانية.',
      locationKm: 280,
      actionLabel: 'View Rest Area',
      actionLabelAr: 'عرض الاستراحة'
    },
    {
      id: 'rec-3',
      title: 'Saher Speed Camera Alert',
      titleAr: 'تنبيه رادار ساهر',
      type: 'camera',
      reason: 'Speed cameras detected at KM 180 (140 km/h) and KM 265 (80 km/h). Proactive warnings will sound 1.5 km prior.',
      reasonAr: 'تم رصد رادارات سرعة عند الكيلو 180 (140 كم/س) والكيلو 265 (80 كم/س). ستصدر التنبيهات المسبقة قبل 1.5 كم.',
      locationKm: 180,
      actionLabel: 'Check Cameras',
      actionLabelAr: 'عرض الكاميرات'
    }
  ]
};

// Known Saudi Cities Database
interface CityInfo {
  name: string;
  nameAr: string;
  lat: number;
  lng: number;
}

const saudiCities: Record<string, CityInfo> = {
  'riyadh': { name: 'Riyadh', nameAr: 'الرياض', lat: 24.7136, lng: 46.6753 },
  'الرياض': { name: 'Riyadh', nameAr: 'الرياض', lat: 24.7136, lng: 46.6753 },
  'madinah': { name: 'Madinah Al Munawwarah', nameAr: 'المدينة المنورة', lat: 24.5247, lng: 39.5692 },
  'المدينة': { name: 'Madinah Al Munawwarah', nameAr: 'المدينة المنورة', lat: 24.5247, lng: 39.5692 },
  'المدينة المنورة': { name: 'Madinah Al Munawwarah', nameAr: 'المدينة المنورة', lat: 24.5247, lng: 39.5692 },
  'medina': { name: 'Madinah Al Munawwarah', nameAr: 'المدينة المنورة', lat: 24.5247, lng: 39.5692 },
  'makkah': { name: 'Makkah Al Mukarramah', nameAr: 'مكة المكرمة', lat: 21.3891, lng: 39.8579 },
  'مكة': { name: 'Makkah Al Mukarramah', nameAr: 'مكة المكرمة', lat: 21.3891, lng: 39.8579 },
  'مكة المكرمة': { name: 'Makkah Al Mukarramah', nameAr: 'مكة المكرمة', lat: 21.3891, lng: 39.8579 },
  'mecca': { name: 'Makkah Al Mukarramah', nameAr: 'مكة المكرمة', lat: 21.3891, lng: 39.8579 },
  'jeddah': { name: 'Jeddah', nameAr: 'جدة', lat: 21.5433, lng: 39.1728 },
  'جدة': { name: 'Jeddah', nameAr: 'جدة', lat: 21.5433, lng: 39.1728 },
  'dammam': { name: 'Dammam', nameAr: 'الدمام', lat: 26.4207, lng: 50.0888 },
  'الدمام': { name: 'Dammam', nameAr: 'الدمام', lat: 26.4207, lng: 50.0888 },
  'khobar': { name: 'Khobar', nameAr: 'الخبر', lat: 26.2172, lng: 50.1971 },
  'الخبر': { name: 'Khobar', nameAr: 'الخبر', lat: 26.2172, lng: 50.1971 },
  'abha': { name: 'Abha', nameAr: 'أبها', lat: 18.2164, lng: 42.5053 },
  'أبها': { name: 'Abha', nameAr: 'أبها', lat: 18.2164, lng: 42.5053 },
  'tabuk': { name: 'Tabuk', nameAr: 'تبوك', lat: 28.3835, lng: 36.5662 },
  'تبوك': { name: 'Tabuk', nameAr: 'تبوك', lat: 28.3835, lng: 36.5662 },
  'hail': { name: 'Hail', nameAr: 'حائل', lat: 27.5219, lng: 41.6961 },
  'حائل': { name: 'Hail', nameAr: 'حائل', lat: 27.5219, lng: 41.6961 },
  'buraidah': { name: 'Buraidah', nameAr: 'بريدة', lat: 26.3260, lng: 43.9750 },
  'بريدة': { name: 'Buraidah', nameAr: 'بريدة', lat: 26.3260, lng: 43.9750 },
  'qassim': { name: 'Al Qassim', nameAr: 'القصيم', lat: 26.3260, lng: 43.9750 },
  'القصيم': { name: 'Al Qassim', nameAr: 'القصيم', lat: 26.3260, lng: 43.9750 },
  'taif': { name: 'Taif', nameAr: 'الطائف', lat: 21.2888, lng: 40.4158 },
  'الطائف': { name: 'Taif', nameAr: 'الطائف', lat: 21.2888, lng: 40.4158 },
  'yanbu': { name: 'Yanbu', nameAr: 'ينبع', lat: 24.0922, lng: 38.0637 },
  'ينبع': { name: 'Yanbu', nameAr: 'ينبع', lat: 24.0922, lng: 38.0637 },
  'alula': { name: 'AlUla', nameAr: 'العلا', lat: 26.6163, lng: 37.9225 },
  'العلا': { name: 'AlUla', nameAr: 'العلا', lat: 26.6163, lng: 37.9225 },
  'jizan': { name: 'Jizan', nameAr: 'جيزان', lat: 16.8894, lng: 42.5511 },
  'جيزان': { name: 'Jizan', nameAr: 'جيزان', lat: 16.8894, lng: 42.5511 },
  'najran': { name: 'Najran', nameAr: 'نجران', lat: 17.4933, lng: 44.1277 },
  'نجران': { name: 'Najran', nameAr: 'نجران', lat: 17.4933, lng: 44.1277 },
  'ahsa': { name: 'Al Ahsa', nameAr: 'الأحساء', lat: 25.3800, lng: 49.5800 },
  'الأحساء': { name: 'Al Ahsa', nameAr: 'الأحساء', lat: 25.3800, lng: 49.5800 },
  'الهفوف': { name: 'Al Ahsa', nameAr: 'الأحساء', lat: 25.3800, lng: 49.5800 },
  'arar': { name: 'Arar', nameAr: 'عرعر', lat: 30.9753, lng: 41.0381 },
  'عرعر': { name: 'Arar', nameAr: 'عرعر', lat: 30.9753, lng: 41.0381 },
  'jouf': { name: 'Al Jouf', nameAr: 'الجوف', lat: 29.9697, lng: 40.2064 },
  'الجوف': { name: 'Al Jouf', nameAr: 'الجوف', lat: 29.9697, lng: 40.2064 },
  'سكاكا': { name: 'Sakaka', nameAr: 'سكاكا', lat: 29.9697, lng: 40.2064 },
  'hafar': { name: 'Hafar Al Batin', nameAr: 'حفر الباطن', lat: 28.4342, lng: 45.9636 },
  'حفر الباطن': { name: 'Hafar Al Batin', nameAr: 'حفر الباطن', lat: 28.4342, lng: 45.9636 }
};

function getCityInfo(input: string, isOrigin: boolean): CityInfo {
  const normalized = (input || '').trim().toLowerCase();
  for (const [key, info] of Object.entries(saudiCities)) {
    if (normalized.includes(key)) {
      return info;
    }
  }
  // Fallback for custom unlisted city
  const isAr = /[\u0600-\u06FF]/.test(input);
  if (isOrigin) {
    return {
      name: isAr ? input : input || 'Origin City',
      nameAr: isAr ? input : 'مدينة الانطلاق',
      lat: 24.5247 + (Math.random() - 0.5) * 2,
      lng: 39.5692 + (Math.random() - 0.5) * 2
    };
  } else {
    return {
      name: isAr ? input : input || 'Destination City',
      nameAr: isAr ? input : 'مدينة الوصول',
      lat: 24.7136 + (Math.random() - 0.5) * 2,
      lng: 46.6753 + (Math.random() - 0.5) * 2
    };
  }
}

export function generateDynamicTripData(
  originStr: string,
  destStr: string,
  deptDate: string = '2026-08-10',
  deptTime: string = '07:00'
): TripData {
  const orig = getCityInfo(originStr, true);
  const dest = getCityInfo(destStr, false);

  // Haversine Distance
  const R = 6371;
  const dLat = (dest.lat - orig.lat) * Math.PI / 180;
  const dLng = (dest.lng - orig.lng) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(orig.lat * Math.PI / 180) * Math.cos(dest.lat * Math.PI / 180) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const straightKm = R * c;
  const totalDistanceKm = Math.max(120, Math.round(straightKm * 1.25)); // highway multiplier

  const totalMinutes = Math.round((totalDistanceKm / 105) * 60);
  const estHours = Math.floor(totalMinutes / 60);
  const estMins = totalMinutes % 60;

  // Calculate ETA
  const [hStr, mStr] = deptTime.split(':');
  const startH = parseInt(hStr || '7', 10);
  const startM = parseInt(mStr || '0', 10);
  const arrTotalMins = (startH * 60 + startM + totalMinutes) % (24 * 60);
  const arrH = Math.floor(arrTotalMins / 60);
  const arrM = arrTotalMins % 60;
  const expectedArrivalTime = `${arrH.toString().padStart(2, '0')}:${arrM.toString().padStart(2, '0')}`;

  // Generate 7 Waypoints
  const waypoints = [];
  const stepsCount = 6;
  for (let i = 0; i <= stepsCount; i++) {
    const fraction = i / stepsCount;
    // Slight arc curve for natural road look
    const curveOffset = Math.sin(fraction * Math.PI) * 0.12;
    const lat = Number((orig.lat + (dest.lat - orig.lat) * fraction + curveOffset).toFixed(4));
    const lng = Number((orig.lng + (dest.lng - orig.lng) * fraction - curveOffset * 0.5).toFixed(4));
    const distFromStart = Math.round(totalDistanceKm * fraction);

    let wpName = `${orig.name} Expressway`;
    let wpNameAr = `طريق ${orig.nameAr} السريع`;
    let coverageStatus: 'strong' | 'weak' | 'no_coverage' = 'strong';
    let riskLevel: 'low' | 'moderate' | 'high' = 'low';
    let speedLimit = 140;

    if (i === 0) {
      wpName = `${orig.name} Limits`;
      wpNameAr = `مشارف ${orig.nameAr}`;
      speedLimit = 120;
    } else if (i === stepsCount) {
      wpName = `${dest.name} Entry`;
      wpNameAr = `مدخل ${dest.nameAr}`;
      speedLimit = 100;
    } else if (fraction >= 0.35 && fraction <= 0.55) {
      wpName = `${orig.name} - ${dest.name} Desert Corridor`;
      wpNameAr = `ممر صحراء ${orig.nameAr} - ${dest.nameAr}`;
      coverageStatus = fraction >= 0.42 && fraction <= 0.50 ? 'no_coverage' : 'weak';
      riskLevel = coverageStatus === 'no_coverage' ? 'high' : 'moderate';
      speedLimit = coverageStatus === 'no_coverage' ? 80 : 100;
    }

    waypoints.push({
      name: wpName,
      nameAr: wpNameAr,
      distanceFromStartKm: distFromStart,
      speedLimitKmH: speedLimit,
      weather: fraction > 0.3 && fraction < 0.7 ? 'Desert Heat & Dust' : 'Clear Sky',
      temperatureC: Math.round(36 + Math.sin(fraction * Math.PI) * 7),
      coverageStatus,
      riskLevel,
      lat,
      lng
    });
  }

  // Generate Dead Zone between 38% and 52%
  const deadZoneStart = Math.round(totalDistanceKm * 0.38);
  const deadZoneEnd = Math.round(totalDistanceKm * 0.52);
  const midLat = Number(((orig.lat + dest.lat) / 2).toFixed(4));
  const midLng = Number(((orig.lng + dest.lng) / 2).toFixed(4));

  const coverageZones = [
    {
      id: 'cz-1',
      name: `${orig.name} Region High Speed Corridor`,
      nameAr: `قطاع شبكة ${orig.nameAr} السريع`,
      startKm: 0,
      endKm: deadZoneStart - 30,
      status: 'strong' as const,
      description: 'Full 5G cellular coverage.',
      descriptionAr: 'تغطية شبكة 5G كاملة ومستمرة.',
      center: { lat: orig.lat, lng: orig.lng }
    },
    {
      id: 'cz-2',
      name: 'Desert Transition (Weak Signal)',
      nameAr: 'المنطقة الصحراوية (تغطية ضعيفة)',
      startKm: deadZoneStart - 30,
      endKm: deadZoneStart,
      status: 'weak' as const,
      description: 'Cellular signal weakening. Prepare offline maps.',
      descriptionAr: 'ضعف تدريجي في إشارة الجوال. يرجى تفعيل الخرائط أوفلاين.',
      center: { lat: midLat - 0.1, lng: midLng - 0.1 }
    },
    {
      id: 'cz-3',
      name: `Highway Desert Dead Zone (${deadZoneEnd - deadZoneStart} km)`,
      nameAr: `منطقة انقطاع التغطية الصحراوية (${deadZoneEnd - deadZoneStart} كم)`,
      startKm: deadZoneStart,
      endKm: deadZoneEnd,
      status: 'no_coverage' as const,
      description: `Zero cellular signal for ${deadZoneEnd - deadZoneStart} km. Mirsad offline mode active.`,
      descriptionAr: `انقطاع تام لشبكة الجوال لمسافة ${deadZoneEnd - deadZoneStart} كم. نظام مرصاد أوفلاين يعمل.`,
      center: { lat: midLat, lng: midLng }
    },
    {
      id: 'cz-4',
      name: `${dest.name} Region Corridor`,
      nameAr: `قطاع شبكة ${dest.nameAr}`,
      startKm: deadZoneEnd,
      endKm: totalDistanceKm,
      status: 'strong' as const,
      description: '5G network connection restored.',
      descriptionAr: 'عادت تغطية 5G بالكامل.',
      center: { lat: dest.lat, lng: dest.lng }
    }
  ];

  // Rest Stops & Mosques
  const stops = [
    {
      id: 'stop-1',
      name: `SASCO Oasis - ${orig.name} Highway`,
      nameAr: `محطة ساسكو - طريق ${orig.nameAr}`,
      type: 'fuel' as const,
      distanceKm: Math.round(totalDistanceKm * 0.18),
      eta: '08:15',
      rating: 4.7,
      facilities: ['24/7 Fuel', 'EV Charger', 'Coffee Shop', 'Air-Conditioned Mosque', 'Restrooms'],
      recommendedReason: 'First recommended refueling & coffee checkpoint.',
      recommendedReasonAr: 'أول نقطة تزويد بالوقود واستراحة قهوة ومسجد على المسار.',
      lat: Number((orig.lat + (dest.lat - orig.lat) * 0.18).toFixed(4)),
      lng: Number((orig.lng + (dest.lng - orig.lng) * 0.18).toFixed(4)),
      hasMosque: true
    },
    {
      id: 'stop-mosque-1',
      name: `Central Highway Mosque & Haven`,
      nameAr: `جامع ومصلى طريق ${orig.nameAr} - ${dest.nameAr}`,
      type: 'mosque' as const,
      distanceKm: Math.round(totalDistanceKm * 0.35),
      eta: '09:45',
      rating: 4.9,
      facilities: ['Spacious Air-Conditioned Prayer Hall', 'Women Section', 'Wudu Area', 'Wheelchair Access'],
      recommendedReason: 'Clean highway mosque facility prior to low-coverage zone.',
      recommendedReasonAr: 'جامع طريق مجهز بمصلى مكيف ومواضئ حديثة قبل منطقة انقطاع الشبكة.',
      lat: Number((orig.lat + (dest.lat - orig.lat) * 0.35).toFixed(4)),
      lng: Number((orig.lng + (dest.lng - orig.lng) * 0.35).toFixed(4)),
      hasMosque: true,
      prayerName: 'Duha / Rest',
      prayerNameAr: 'صلاة واستراحة'
    },
    {
      id: 'stop-2',
      name: `Desert Highway Rest Complex & Mosque`,
      nameAr: `مجمع استراحة ومسجد صحراء ${orig.nameAr}`,
      type: 'rest_area' as const,
      distanceKm: Math.round(totalDistanceKm * 0.58),
      eta: '11:30',
      rating: 4.6,
      facilities: ['Dining Hall', 'Air-Conditioned Musalla', 'Rest Area', 'Tire Workshop'],
      recommendedReason: 'Recommended fatigue break and Dhuhr prayer stop.',
      recommendedReasonAr: 'توقف موصى به لأداء صلاة الظهر والاستراحة لتفادي الإرهاق.',
      lat: Number((orig.lat + (dest.lat - orig.lat) * 0.58).toFixed(4)),
      lng: Number((orig.lng + (dest.lng - orig.lng) * 0.58).toFixed(4)),
      hasMosque: true,
      prayerName: 'Dhuhr Prayer',
      prayerNameAr: 'صلاة الظهر',
      prayerTime: '12:15 PM'
    },
    {
      id: 'stop-3',
      name: `Services & Gateway Mosque - ${dest.name}`,
      nameAr: `مجمع خدمات وجامع مدخل ${dest.nameAr}`,
      type: 'restaurant' as const,
      distanceKm: Math.round(totalDistanceKm * 0.85),
      eta: '13:45',
      rating: 4.8,
      facilities: ['Restaurants', 'Grand Highway Mosque', 'Supermarket', 'Car Inspection'],
      recommendedReason: 'Final quick break and prayer stop before entering city traffic.',
      recommendedReasonAr: 'توقف أخير للاستراحة والصلاة قبل الوصول إلى زحام المدينة.',
      lat: Number((orig.lat + (dest.lat - orig.lat) * 0.85).toFixed(4)),
      lng: Number((orig.lng + (dest.lng - orig.lng) * 0.85).toFixed(4)),
      hasMosque: true,
      prayerName: 'Asr Prayer',
      prayerNameAr: 'صلاة العصر',
      prayerTime: '03:30 PM'
    }
  ];

  // Prayer Times List
  const prayerTimesList = [
    { name: 'Dhuhr', nameAr: 'الظهر', time: '12:15 PM', locationKm: Math.round(totalDistanceKm * 0.58) },
    { name: 'Asr', nameAr: 'العصر', time: '03:30 PM', locationKm: Math.round(totalDistanceKm * 0.85) }
  ];

  // Road Cameras (Saher)
  const roadCameras = [
    {
      id: 'cam-dyn-1',
      name: `Highway Saher Fixed Camera`,
      nameAr: `رادار ساهر - خروج ${orig.nameAr}`,
      type: 'speed_camera' as const,
      locationKm: Math.round(totalDistanceKm * 0.12),
      speedLimitKmH: 140,
      lat: Number((orig.lat + (dest.lat - orig.lat) * 0.12).toFixed(4)),
      lng: Number((orig.lng + (dest.lng - orig.lng) * 0.12).toFixed(4))
    },
    {
      id: 'cam-dyn-2',
      name: `Desert Pass Radar`,
      nameAr: `رادار سرعة - ممر الصحراء`,
      type: 'speed_camera' as const,
      locationKm: Math.round(totalDistanceKm * 0.44),
      speedLimitKmH: 80,
      lat: Number((orig.lat + (dest.lat - orig.lat) * 0.44).toFixed(4)),
      lng: Number((orig.lng + (dest.lng - orig.lng) * 0.44).toFixed(4))
    },
    {
      id: 'cam-dyn-3',
      name: `City Gate Saher Monitor`,
      nameAr: `رادار ساهر - مشارف ${dest.nameAr}`,
      type: 'speed_camera' as const,
      locationKm: Math.round(totalDistanceKm * 0.82),
      speedLimitKmH: 100,
      lat: Number((orig.lat + (dest.lat - orig.lat) * 0.82).toFixed(4)),
      lng: Number((orig.lng + (dest.lng - orig.lng) * 0.82).toFixed(4))
    }
  ];

  // Weather
  const weatherConditions = [
    {
      location: orig.name,
      locationAr: orig.nameAr,
      temperatureC: 36,
      condition: 'Sunny & Clear',
      conditionAr: 'مشمس وصافٍ',
      windSpeedKmH: 14,
      humidity: 22,
      visibilityKm: 10
    },
    {
      location: 'Desert Pass',
      locationAr: 'الممر الصحراوي',
      temperatureC: 42,
      condition: 'High Desert Heat',
      conditionAr: 'حرارة صحراوية مرتفعة',
      windSpeedKmH: 26,
      humidity: 14,
      visibilityKm: 9,
      warning: 'High asphalt temperature. Inspect tire pressure!',
      warningAr: 'حرارة الإسفلت مرتفعة. افحص ضغط الإطارات!'
    },
    {
      location: dest.name,
      locationAr: dest.nameAr,
      temperatureC: 37,
      condition: 'Clear Sky',
      conditionAr: 'سماء صافية',
      windSpeedKmH: 15,
      humidity: 20,
      visibilityKm: 10
    }
  ];

  // Risk Score
  const riskScore = {
    level: totalDistanceKm > 1000 ? ('high' as const) : ('moderate' as const),
    scoreNumber: totalDistanceKm > 1000 ? 74 : 45,
    title: totalDistanceKm > 1000 ? 'High Risk - Ultra Long Highway' : 'Moderate Trip Risk',
    titleAr: totalDistanceKm > 1000 ? 'خطورة عالية - مسافة فائقة الطول' : 'مستوى خطورة متوسط للرحلة',
    explanation: `Total trip distance is ${totalDistanceKm} km with a ${deadZoneEnd - deadZoneStart} km cellular dead zone. Requires scheduled rest stops and speed monitoring.`,
    explanationAr: `إجمالي مسافة الرحلة ${totalDistanceKm} كم وتتضمن منطقة انقطاع تغطية لمسافة ${deadZoneEnd - deadZoneStart} كم. تتطلب أخذ استراحات مجدولة ومتابعة السرعة.`,
    factors: [
      {
        factor: 'Desert Dead Zone',
        factorAr: 'منطقة انقطاع الشبكة الصحراوية',
        impact: 'medium' as const,
        description: `Cellular signal drops between KM ${deadZoneStart} and KM ${deadZoneEnd}.`,
        descriptionAr: `انقطاع إشارة الجوال بين الكيلو ${deadZoneStart} والكيلو ${deadZoneEnd}.`
      },
      {
        factor: 'Speed Limit Adjustments',
        factorAr: 'تغيرات حدود السرعة ورادارات ساهر',
        impact: 'medium' as const,
        description: 'Monitored speed camera zones along desert highway curves.',
        descriptionAr: 'مناطق رادارات سرعة مراقبة على طول المنحنيات الصحراوية.'
      }
    ]
  };

  const smartRecommendations = [
    {
      id: 'rec-dyn-1',
      title: 'Coverage Loss & Speed Drop Ahead',
      titleAr: 'تنبيه انقطاع التغطية وانخفاض السرعة القادم',
      type: 'coverage' as const,
      reason: `Prepare for a ${deadZoneEnd - deadZoneStart} km no-coverage zone starting at KM ${deadZoneStart}. Offline mode will automatically enable.`,
      reasonAr: `استعد لمنطقة انقطاع تغطية لمسافة ${deadZoneEnd - deadZoneStart} كم تبدأ عند الكيلو ${deadZoneStart}. سيعمل النظام أوفلاين تلقائياً.`,
      locationKm: deadZoneStart,
      actionLabel: 'View Dead Zone',
      actionLabelAr: 'عرض منطقة الانقطاع'
    },
    {
      id: 'rec-dyn-2',
      title: 'Scheduled Rest & Prayer Stop',
      titleAr: 'توقف مجدول للراحة والصلاة',
      type: 'rest' as const,
      reason: 'Take a 15-minute fatigue break and prayer stop at intermediate highway complex.',
      reasonAr: 'خذ استراحة لمدة 15 دقيقة وأدِّ الصلاة في مجمع الخدمات والاستراحة.',
      locationKm: Math.round(totalDistanceKm * 0.58),
      actionLabel: 'View Rest Station',
      actionLabelAr: 'عرض محطة الاستراحة'
    }
  ];

  return {
    id: `trip-${Date.now()}`,
    origin: orig.name,
    originAr: orig.nameAr,
    destination: dest.name,
    destinationAr: dest.nameAr,
    departureDate: deptDate,
    departureTime: deptTime,
    totalDistanceKm,
    estimatedDurationHours: estHours,
    estimatedDurationMinutes: estMins,
    expectedArrivalTime,
    waypoints,
    roadCameras,
    stops,
    prayerTimesList,
    coverageZones,
    weatherConditions,
    riskScore,
    smartRecommendations
  };
}

export const alternativeDemoTrips: Record<string, TripData> = {
  'jeddah-dammam': generateDynamicTripData('Jeddah', 'Dammam', '2026-08-10', '06:00'),
  'makkah-tabuk': generateDynamicTripData('Makkah Al Mukarramah', 'Tabuk', '2026-08-10', '07:00'),
  'riyadh-abha': generateDynamicTripData('Riyadh', 'Abha', '2026-08-10', '06:30'),
  'madinah-riyadh': defaultTripMadinahRiyadh
};


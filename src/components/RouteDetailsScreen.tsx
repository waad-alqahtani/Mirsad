import React from 'react';
import { TripData, Language } from '../types';
import { getTranslation } from '../translations';
import { Gauge, Sun, Radio, ShieldAlert, AlertTriangle, CheckCircle, Flame, Wind, Eye } from 'lucide-react';

interface RouteDetailsScreenProps {
  trip: TripData;
  language: Language;
}

export const RouteDetailsScreen: React.FC<RouteDetailsScreenProps> = ({ trip, language }) => {
  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'high':
        return {
          label: language === 'ar' ? '🔴 تحذير / خطورة عالية' : '🔴 Warning / High Risk',
          cls: 'bg-red-100 text-red-700 border-red-200'
        };
      case 'moderate':
        return {
          label: language === 'ar' ? '🟡 انتباه / خطورة متوسطة' : '🟡 Attention / Moderate Risk',
          cls: 'bg-orange-50 text-orange-600 border-orange-200'
        };
      default:
        return {
          label: language === 'ar' ? '🟢 آمن / خطورة منخفضة' : '🟢 Safe / Low Risk',
          cls: 'bg-emerald-100 text-emerald-700 border-emerald-200'
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-6 px-4">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900 uppercase tracking-tight">
            {getTranslation(language, 'routeDetailsTitle')}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5 font-medium">
            {language === 'ar' ? 'معلومات الطرق، الحدود المسموحة للسرعة، وتغطية الشبكة' : 'Highway conditions, posted limits, and cellular dead zones'}
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full border text-xs font-black uppercase tracking-wider ${getRiskBadge(trip.riskScore.level).cls}`}>
          {getRiskBadge(trip.riskScore.level).label}
        </div>
      </div>

      {/* Environmental & Highway Segment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Weather Checkpoints */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 flex items-center gap-2 border-b border-stone-100 pb-3">
            <Sun className="w-4 h-4 text-orange-600" />
            <span>{getTranslation(language, 'weather')} & Temperature</span>
          </h3>

          <div className="space-y-3">
            {trip.weatherConditions.map((w, idx) => (
              <div key={idx} className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900 text-sm">
                    {language === 'ar' ? w.locationAr : w.location}
                  </span>
                  <span className="font-mono font-black text-orange-600 text-sm">
                    {w.temperatureC}°C
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-stone-500 font-medium">
                  <span>{language === 'ar' ? w.conditionAr : w.condition}</span>
                  <span className="flex items-center gap-1 font-mono">
                    <Wind className="w-3.5 h-3.5 text-stone-700" /> {w.windSpeedKmH} km/h
                  </span>
                </div>
                {w.warning && (
                  <div className="bg-orange-50 border border-orange-200 text-orange-900 text-xs p-2.5 rounded-lg flex items-center gap-1.5 mt-1 font-medium">
                    <AlertTriangle className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                    <span>{language === 'ar' ? w.warningAr : w.warning}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Network Coverage Corridors */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4 shadow-sm">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 flex items-center gap-2 border-b border-stone-100 pb-3">
            <Radio className="w-4 h-4 text-orange-600" />
            <span>{getTranslation(language, 'networkCoverage')}</span>
          </h3>

          <div className="space-y-3">
            {trip.coverageZones.map(cz => (
              <div key={cz.id} className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900 text-sm">
                    {language === 'ar' ? cz.nameAr : cz.name}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    cz.status === '5G' ? 'bg-emerald-100 text-emerald-800' :
                    cz.status === '4G' ? 'bg-stone-200 text-stone-800' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {cz.status === 'limited' ? '⚠️ Dead Zone' : cz.status}
                  </span>
                </div>
                <div className="text-xs text-stone-500 font-mono font-bold">
                  KM {cz.startKm} ➔ KM {cz.endKm} ({cz.endKm - cz.startKm} km)
                </div>
                <p className="text-xs text-stone-600 font-medium">
                  {language === 'ar' ? cz.descriptionAr : cz.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Speed Limits & Risk Factors */}
      <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4 shadow-sm">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 flex items-center gap-2 border-b border-stone-100 pb-3">
          <Gauge className="w-4 h-4 text-stone-800" />
          <span>{getTranslation(language, 'riskScoreExplanation')}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {trip.riskScore.factors.map((factor, idx) => (
            <div key={idx} className="bg-stone-50 border border-stone-200 p-3.5 rounded-xl space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900">
                  {language === 'ar' ? factor.factorAr : factor.factor}
                </span>
                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded uppercase ${
                  factor.impact === 'high' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-800'
                }`}>
                  {factor.impact.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-stone-500 font-medium">
                {language === 'ar' ? factor.descriptionAr : factor.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

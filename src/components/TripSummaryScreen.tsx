import React from 'react';
import { TripData, Language, LiveSimulationState } from '../types';
import { getTranslation } from '../translations';
import { Award, ShieldAlert, Navigation, Clock, Coffee, Sparkles, CheckCircle, RefreshCw, AlertOctagon } from 'lucide-react';

interface TripSummaryScreenProps {
  trip: TripData;
  language: Language;
  simState: LiveSimulationState;
  onPlanNewTrip: () => void;
}

export const TripSummaryScreen: React.FC<TripSummaryScreenProps> = ({
  trip,
  language,
  simState,
  onPlanNewTrip
}) => {
  const avgSpeed = simState.currentDistanceKm > 0 && simState.drivingDurationMinutes > 0
    ? Math.round((simState.currentDistanceKm / (simState.drivingDurationMinutes / 60)))
    : 118;

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-6 px-4">
      {/* Title Header */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 text-center space-y-3 relative overflow-hidden shadow-sm flex flex-col items-center">
        <img
          src="/logo.jpg"
          alt="شعار مرصاد - Mirsad Logo"
          referrerPolicy="no-referrer"
          className="h-16 w-auto object-contain mb-1 mix-blend-multiply"
        />
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-widest">
          <Award className="w-4 h-4 text-orange-600" />
          <span>{getTranslation(language, 'summaryTitle')}</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-black text-stone-900 uppercase tracking-tight">
          {language === 'ar' ? 'تقرير قيادة وتكامل رحلة مرصاد' : 'Mirsad Highway Journey Safety Report'}
        </h2>

        <p className="text-xs sm:text-sm text-stone-500 max-w-xl mx-auto font-medium">
          {language === 'ar'
            ? 'اكتملت الرحلة بنجاح. استعرض إحصائيات السرعة، والتوقفات، وتنبيهات الأمان السريعة.'
            : 'Journey analysis completed. Review your driving metrics, warnings, and AI safety insights.'}
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Distance */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="text-stone-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
            <Navigation className="w-4 h-4 text-orange-600" />
            <span>{getTranslation(language, 'totalDistance')}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 font-mono tracking-tight">
            {simState.currentDistanceKm.toFixed(0)} <span className="text-xs text-stone-400 font-sans">KM</span>
          </div>
        </div>

        {/* Avg Speed */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="text-stone-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-stone-800" />
            <span>{getTranslation(language, 'avgSpeed')}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 font-mono tracking-tight">
            {avgSpeed} <span className="text-xs text-stone-400 font-sans">KM/H</span>
          </div>
        </div>

        {/* Speed Warnings */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="text-stone-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span>{getTranslation(language, 'speedWarningsTriggered')}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-red-600 font-mono tracking-tight">
            {simState.speedWarningCount}
          </div>
        </div>

        {/* Network & Camera Safety Encounters */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="text-stone-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
            <AlertOctagon className="w-4 h-4 text-amber-600" />
            <span>{language === 'ar' ? 'التغطية والرادارات' : 'Dead Zones & Cams'}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 font-mono tracking-tight">
            {simState.coverageWarningCount + (simState.cameraWarningCount || 0)}
          </div>
        </div>
      </div>

      {/* AI Smart Engine Retrospective */}
      <div className="bg-stone-900 text-white border border-stone-800 rounded-2xl p-6 space-y-4 shadow-md">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-orange-400 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-orange-500" />
          <span>{getTranslation(language, 'aiInsightsTitle')}</span>
        </h3>

        <div className="space-y-3">
          {trip.smartRecommendations.map(rec => (
            <div key={rec.id} className="bg-stone-950 border border-stone-800 p-4 rounded-xl flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-stone-200">
                  {language === 'ar' ? rec.titleAr : rec.title}
                </h4>
                <p className="text-xs text-stone-400 mt-1 leading-relaxed font-medium">
                  {language === 'ar' ? rec.reasonAr : rec.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action to plan new trip */}
      <div className="text-center pt-2">
        <button
          onClick={onPlanNewTrip}
          className="bg-orange-600 hover:bg-orange-500 text-white font-black px-6 py-3.5 rounded-xl shadow-lg shadow-orange-600/20 inline-flex items-center gap-2 transition-all active:scale-95 text-xs uppercase tracking-wider"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{getTranslation(language, 'planNewTrip')}</span>
        </button>
      </div>
    </div>
  );
};

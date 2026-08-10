import React from 'react';
import { TripData, Language } from '../types';
import { getTranslation } from '../translations';
import { MapView } from './MapView';
import { Navigation, Clock, Coffee, ShieldAlert, Play, Flag, MapPin, Compass } from 'lucide-react';

interface TripOverviewScreenProps {
  trip: TripData;
  language: Language;
  onStartSimulation: () => void;
}

export const TripOverviewScreen: React.FC<TripOverviewScreenProps> = ({
  trip,
  language,
  onStartSimulation
}) => {
  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'moderate':
        return 'bg-orange-50 text-orange-600 border-orange-200';
      default:
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-6 px-4">
      {/* Route Header Banner */}
      <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-orange-50 border border-orange-200 p-3 rounded-xl text-orange-600">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-400">
              <span className="flex items-center gap-1 text-stone-800">
                <MapPin className="w-3.5 h-3.5 text-orange-600" />
                {language === 'ar' ? trip.originAr : trip.origin}
              </span>
              <span>➔</span>
              <span className="flex items-center gap-1 text-stone-800">
                <Flag className="w-3.5 h-3.5 text-stone-800" />
                {language === 'ar' ? trip.destinationAr : trip.destination}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 mt-1 uppercase tracking-tight">
              {language === 'ar' ? trip.originAr : trip.origin} {language === 'ar' ? 'إلى' : 'to'} {language === 'ar' ? trip.destinationAr : trip.destination}
            </h2>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onStartSimulation}
          className="bg-orange-600 hover:bg-orange-500 text-white font-black px-5 py-3 rounded-xl shadow-lg shadow-orange-600/20 flex items-center gap-2 transition-all active:scale-95 text-xs uppercase tracking-wider"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>{getTranslation(language, 'startDriveSim')}</span>
        </button>
      </div>

      {/* Main Interactive Map */}
      <MapView trip={trip} language={language} simulatedDistanceKm={0} />

      {/* Trip Summary Grid Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Distance */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-stone-400 text-[10px] font-black uppercase tracking-widest">
            <Navigation className="w-4 h-4 text-orange-600" />
            <span>{getTranslation(language, 'totalDistance')}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 font-mono tracking-tight">
            {trip.totalDistanceKm} <span className="text-xs text-stone-400 font-sans">KM</span>
          </div>
        </div>

        {/* Est. Duration */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-stone-400 text-[10px] font-black uppercase tracking-widest">
            <Clock className="w-4 h-4 text-stone-800" />
            <span>{getTranslation(language, 'estimatedDuration')}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 font-mono tracking-tight">
            {trip.estimatedDurationHours}h {trip.estimatedDurationMinutes}m
          </div>
        </div>

        {/* Recommended Stops */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-stone-400 text-[10px] font-black uppercase tracking-widest">
            <Coffee className="w-4 h-4 text-orange-600" />
            <span>{getTranslation(language, 'recommendedStopsCount')}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 font-mono tracking-tight">
            {trip.stops.length} <span className="text-xs text-stone-400 font-sans">{language === 'ar' ? 'محطات' : 'stops'}</span>
          </div>
        </div>

        {/* Risk Score */}
        <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-stone-400 text-[10px] font-black uppercase tracking-widest">
            <ShieldAlert className="w-4 h-4 text-orange-600" />
            <span>{getTranslation(language, 'riskLevel')}</span>
          </div>
          <div>
            <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${getRiskBadge(trip.riskScore.level)}`}>
              {language === 'ar' ? trip.riskScore.titleAr : trip.riskScore.title}
            </span>
          </div>
        </div>
      </div>

      {/* Smart Engine Explanation Card */}
      <div className="bg-stone-900 text-white border border-stone-800 rounded-2xl p-6 space-y-3 shadow-md">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-orange-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          {language === 'ar' ? 'تحليل مرصاد للرحلة' : 'Mirsad Smart Engine Trip Analysis'}
        </h3>
        <p className="text-sm text-stone-300 leading-relaxed font-medium">
          {language === 'ar' ? trip.riskScore.explanationAr : trip.riskScore.explanation}
        </p>
      </div>
    </div>
  );
};

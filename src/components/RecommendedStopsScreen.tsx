import React, { useState } from 'react';
import { TripData, Language, StopType, RestStop } from '../types';
import { getTranslation } from '../translations';
import { Coffee, Fuel, Utensils, Wrench, Check, Plus, Star, MapPin, Clock } from 'lucide-react';

interface RecommendedStopsScreenProps {
  trip: TripData;
  language: Language;
  onToggleAddStop: (stopId: string) => void;
  addedStopIds: string[];
}

export const RecommendedStopsScreen: React.FC<RecommendedStopsScreenProps> = ({
  trip,
  language,
  onToggleAddStop,
  addedStopIds
}) => {
  const [filterType, setFilterType] = useState<'all' | StopType>('all');

  const filteredStops = trip.stops.filter(stop => {
    if (filterType === 'all') return true;
    return stop.type === filterType;
  });

  const getStopTypeBadge = (type: StopType) => {
    switch (type) {
      case 'fuel':
        return { label: getTranslation(language, 'filterFuel'), icon: <Fuel className="w-3.5 h-3.5" />, cls: 'bg-orange-50 text-orange-600 border-orange-200' };
      case 'rest_area':
        return { label: getTranslation(language, 'filterRest'), icon: <Coffee className="w-3.5 h-3.5" />, cls: 'bg-stone-100 text-stone-800 border-stone-200' };
      case 'restaurant':
        return { label: getTranslation(language, 'filterFood'), icon: <Utensils className="w-3.5 h-3.5" />, cls: 'bg-orange-100 text-orange-800 border-orange-200' };
      case 'services':
        return { label: getTranslation(language, 'filterServices'), icon: <Wrench className="w-3.5 h-3.5" />, cls: 'bg-stone-200 text-stone-900 border-stone-300' };
      case 'mosque':
        return { label: language === 'ar' ? 'مسجد ومصلى 🕌' : 'Mosque & Musalla 🕌', icon: <span className="text-xs">🕌</span>, cls: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold' };
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-6 px-4">
      {/* Title & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900 uppercase tracking-tight">
            {getTranslation(language, 'stopsTitle')}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5 font-medium">
            {language === 'ar' ? 'استراحات ومساجد ومحطات موصى بها على طول الطريق' : 'Proactively recommended rest stops and highway mosques for driver comfort'}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: getTranslation(language, 'filterAll') },
            { id: 'mosque', label: language === 'ar' ? 'المساجد والمصليات 🕌' : 'Mosques 🕌' },
            { id: 'fuel', label: 'Fuel ⛽' },
            { id: 'rest_area', label: 'Rest Areas ☕' },
            { id: 'restaurant', label: 'Food 🍽️' },
            { id: 'services', label: 'Services 🛠️' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                filterType === f.id
                  ? 'bg-stone-900 text-white shadow'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Highway Prayer Times & Mosques Schedule Banner - Calm & Subtle Design */}
      {trip.prayerTimesList && (
        <div className="bg-stone-100/80 rounded-2xl p-4 sm:p-5 border border-stone-200 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-stone-200/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🕌</span>
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wide text-stone-900">
                  {language === 'ar' ? 'جدول أوقات الصلاة والمساجد على الطريق' : 'Highway Prayer Schedule & Mosques'}
                </h3>
                <p className="text-[11px] text-stone-500 font-medium">
                  {language === 'ar' ? 'ربط تلقائي لأوقات الصلاة بأقرب المساجد المجهزة على المسار' : 'Automatically mapped prayer times to highway mosques'}
                </p>
              </div>
            </div>
            <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              {language === 'ar' ? 'مصليات مجهزة' : 'Verified Facilities'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {trip.prayerTimesList.map((pt, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl border border-stone-200 flex items-center justify-between shadow-xs">
                <div>
                  <div className="text-xs font-bold text-stone-900">
                    {language === 'ar' ? `صلاة ${pt.nameAr}` : `${pt.name} Prayer`}
                  </div>
                  <div className="text-[11px] text-stone-500 font-mono mt-0.5">
                    KM {pt.locationKm} ({language === 'ar' ? 'مسجد مكيف' : 'Highway Mosque'})
                  </div>
                </div>
                <div className="bg-stone-100 text-stone-800 border border-stone-200 text-xs font-bold px-2.5 py-1 rounded-lg font-mono">
                  {pt.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rest Stop Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredStops.map(stop => {
          const isAdded = addedStopIds.includes(stop.id);
          const typeInfo = getStopTypeBadge(stop.type);

          return (
            <div
              key={stop.id}
              className={`bg-white border rounded-2xl p-5 space-y-4 transition-all shadow-sm ${
                isAdded ? 'border-orange-500 ring-2 ring-orange-500/20' : 'border-stone-200 hover:border-stone-300'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border flex items-center gap-1 ${typeInfo.cls}`}>
                      {typeInfo.icon}
                      {typeInfo.label}
                    </span>
                    <span className="flex items-center gap-1 text-orange-600 text-xs font-black font-mono">
                      <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500" /> {stop.rating}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-stone-900 mt-1.5">
                    {language === 'ar' ? stop.nameAr : stop.name}
                  </h3>
                </div>

                {/* Add Stop Button */}
                <button
                  onClick={() => onToggleAddStop(stop.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-900 hover:bg-stone-800 text-white'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>{getTranslation(language, 'addedStop')}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>{getTranslation(language, 'addStop')}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-stone-50 p-3 rounded-xl border border-stone-200">
                <div className="flex items-center gap-1.5 text-stone-700 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-orange-600" />
                  <span>{stop.distanceKm} km {getTranslation(language, 'distanceAway')}</span>
                </div>
                <div className="flex items-center gap-1.5 text-stone-700 font-medium">
                  <Clock className="w-3.5 h-3.5 text-stone-800" />
                  <span>{getTranslation(language, 'etaLabel')}: {stop.eta}</span>
                </div>
              </div>

              {/* Recommendation Reason */}
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-600">
                  {getTranslation(language, 'whyRecommended')}:
                </span>
                <p className="text-xs text-stone-700 font-medium leading-relaxed bg-orange-50/60 p-2.5 rounded-lg border border-orange-100">
                  {language === 'ar' ? stop.recommendedReasonAr : stop.recommendedReason}
                </p>
              </div>

              {/* Facilities Facilities tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {stop.facilities.map((fac, idx) => (
                  <span key={idx} className="bg-stone-100 text-stone-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-stone-200">
                    {fac}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

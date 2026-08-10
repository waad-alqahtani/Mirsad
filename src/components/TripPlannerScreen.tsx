import React, { useState } from 'react';
import { Language, TripData } from '../types';
import { getTranslation } from '../translations';
import { MapPin, Calendar, Clock, Navigation, Sparkles, ArrowRight, Shield, Zap } from 'lucide-react';

interface TripPlannerScreenProps {
  language: Language;
  onPlanTrip: (origin: string, destination: string, date: string, time: string) => void;
  onSelectPreset: (presetKey: string) => void;
}

export const TripPlannerScreen: React.FC<TripPlannerScreenProps> = ({
  language,
  onPlanTrip,
  onSelectPreset
}) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [departureTime, setDepartureTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlanTrip(origin, destination, departureDate, departureTime);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6 px-4">
      {/* Hero Header */}
      <div className="text-center space-y-3 py-6 relative flex flex-col items-center">
        <img
          src="/logo.jpg"
          alt="شعار مرصاد - Mirsad Logo"
          referrerPolicy="no-referrer"
          className="h-28 sm:h-32 w-auto object-contain mb-2 hover:scale-105 transition-transform mix-blend-multiply"
        />
        <p className="text-sm text-stone-500 max-w-xl mx-auto font-medium">
          {getTranslation(language, 'subTagline')}
        </p>
      </div>

      {/* Main Input Form */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Origin */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 flex items-center gap-1.5 uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-orange-600" />
                {getTranslation(language, 'startLocation')}
              </label>
              <input
                type="text"
                value={origin}
                onChange={e => setOrigin(e.target.value)}
                required
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 font-semibold focus:outline-none focus:border-orange-600 focus:bg-white focus:ring-1 focus:ring-orange-600 transition-all text-sm"
                placeholder={language === 'ar' ? 'أدخل نقطة الانطلاق (مثال: المدينة المنورة)' : 'Enter start city (e.g. Madinah)'}
              />
            </div>

            {/* Destination */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 flex items-center gap-1.5 uppercase tracking-widest">
                <Navigation className="w-4 h-4 text-stone-800" />
                {getTranslation(language, 'destination')}
              </label>
              <input
                type="text"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                required
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 font-semibold focus:outline-none focus:border-orange-600 focus:bg-white focus:ring-1 focus:ring-orange-600 transition-all text-sm"
                placeholder={language === 'ar' ? 'أدخل الوجهة (مثال: الرياض)' : 'Enter destination (e.g. Riyadh)'}
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 flex items-center gap-1.5 uppercase tracking-widest">
                <Calendar className="w-4 h-4 text-orange-600" />
                {getTranslation(language, 'departureDate')}
              </label>
              <input
                type="date"
                value={departureDate}
                onChange={e => setDepartureDate(e.target.value)}
                required
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 font-semibold focus:outline-none focus:border-orange-600 focus:bg-white focus:ring-1 focus:ring-orange-600 transition-all text-sm"
              />
            </div>

            {/* Time */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-stone-400 flex items-center gap-1.5 uppercase tracking-widest">
                <Clock className="w-4 h-4 text-stone-800" />
                {getTranslation(language, 'departureTime')}
              </label>
              <input
                type="time"
                value={departureTime}
                onChange={e => setDepartureTime(e.target.value)}
                required
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-900 font-semibold focus:outline-none focus:border-orange-600 focus:bg-white focus:ring-1 focus:ring-orange-600 transition-all text-sm"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-black text-sm uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-orange-600/20 transition-all flex items-center justify-center gap-2 active:scale-[0.99]"
          >
            <span>{getTranslation(language, 'planTripBtn')}</span>
            <ArrowRight className="w-5 h-5 rtl:rotate-180" />
          </button>
        </form>
      </div>

      {/* Preset Quick Demo Routes */}
      <div className="space-y-3">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 px-1">
          {getTranslation(language, 'quickDemoTrip')}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => onPlanTrip('Madinah Al Munawwarah', 'Riyadh', departureDate || '2026-08-10', departureTime || '07:00')}
            className="bg-white hover:bg-orange-50/50 border border-stone-200 hover:border-orange-300 p-4 rounded-xl text-left rtl:text-right transition-all group shadow-xs"
          >
            <div className="text-sm font-bold text-stone-900 group-hover:text-orange-600 transition-colors uppercase tracking-tight">
              {language === 'ar' ? 'المدينة المنورة ➔ الرياض' : 'Madinah ➔ Riyadh'}
            </div>
            <div className="text-xs text-stone-500 mt-1">
              {language === 'ar' ? 'طريق القصيم السريع (840 كم - 8س 15د)' : 'Via Al Qassim Expressway (840 km)'}
            </div>
          </button>

          <button
            onClick={() => onPlanTrip('Jeddah', 'Dammam', departureDate || '2026-08-10', departureTime || '07:00')}
            className="bg-white hover:bg-orange-50/50 border border-stone-200 hover:border-orange-300 p-4 rounded-xl text-left rtl:text-right transition-all group shadow-xs"
          >
            <div className="text-sm font-bold text-stone-900 group-hover:text-orange-600 transition-colors uppercase tracking-tight">
              {language === 'ar' ? 'جدة ➔ الدمام' : 'Jeddah ➔ Dammam'}
            </div>
            <div className="text-xs text-stone-500 mt-1">
              {language === 'ar' ? 'طريق مكة - الرياض - الشرقية (1280 كم)' : 'Cross-country Highway (1280 km)'}
            </div>
          </button>

          <button
            onClick={() => onPlanTrip('Makkah Al Mukarramah', 'Tabuk', departureDate || '2026-08-10', departureTime || '07:00')}
            className="bg-white hover:bg-orange-50/50 border border-stone-200 hover:border-orange-300 p-4 rounded-xl text-left rtl:text-right transition-all group shadow-xs"
          >
            <div className="text-sm font-bold text-stone-900 group-hover:text-orange-600 transition-colors uppercase tracking-tight">
              {language === 'ar' ? 'مكة المكرمة ➔ تبوك' : 'Makkah ➔ Tabuk'}
            </div>
            <div className="text-xs text-stone-500 mt-1">
              {language === 'ar' ? 'طريق ينبع - ضباء السريع (1020 كم)' : 'Red Sea Coastal Expressway (1020 km)'}
            </div>
          </button>

          <button
            onClick={() => onPlanTrip('Riyadh', 'Abha', departureDate || '2026-08-10', departureTime || '07:00')}
            className="bg-white hover:bg-orange-50/50 border border-stone-200 hover:border-orange-300 p-4 rounded-xl text-left rtl:text-right transition-all group shadow-xs"
          >
            <div className="text-sm font-bold text-stone-900 group-hover:text-orange-600 transition-colors uppercase tracking-tight">
              {language === 'ar' ? 'الرياض ➔ أبها' : 'Riyadh ➔ Abha'}
            </div>
            <div className="text-xs text-stone-500 mt-1">
              {language === 'ar' ? 'طريق الخماسين - عسير (950 كم)' : 'Asir Highway Corridor (950 km)'}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

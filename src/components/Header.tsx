import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../translations';
import { Compass, Globe, Sparkles, ShieldCheck } from 'lucide-react';
import logo from '../assets/images/mirsad_original_logo_1786331401615.jpg';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  onQuickDemoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onToggleLanguage,
  onQuickDemoClick
}) => {
  return (
    <header className="w-full border-b border-stone-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Mirsad Logo"
            className="w-12 h-12 object-contain"
          />

          <div>
            <h1 className="text-xl font-black text-stone-900 tracking-tight">
              MIRSAD
            </h1>

            <p className="text-[9px] sm:text-[10px] text-stone-400 font-bold tracking-widest uppercase">
              Smart Travel & Rescue
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">

          {/* Quick Demo Button */}
          <button
            onClick={onQuickDemoClick}
            className="bg-stone-900 hover:bg-stone-800 text-white border border-stone-800 text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-sm active:scale-95 uppercase tracking-wider"
            title="Load Madinah -> Riyadh Demo Trip"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-pulse" />

            <span className="hidden md:inline">
              Demo Trip
            </span>

            <span className="md:hidden">
              Demo
            </span>
          </button>

          {/* Language Toggle */}
          <button
            onClick={onToggleLanguage}
            className="bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Globe className="w-3.5 h-3.5 text-stone-500" />

            <span>
              {language === 'en' ? 'العربية' : 'English'}
            </span>
          </button>

        </div>
      </div>
    </header>
  );
};

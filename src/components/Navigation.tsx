import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../translations';
import { Map, MapPin, Gauge, Coffee, PlayCircle, Award } from 'lucide-react';

export type TabType = 'planner' | 'overview' | 'details' | 'stops' | 'simulation' | 'summary';

interface NavigationProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  language: Language;
  hasActiveTrip: boolean;
  isSimulating?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onChangeTab,
  language,
  hasActiveTrip,
  isSimulating
}) => {
  const tabs: { id: TabType; labelKey: keyof typeof import('../translations').translations['en']; icon: React.ReactNode }[] = [
    { id: 'planner', labelKey: 'navPlanner', icon: <MapPin className="w-4 h-4" /> },
    { id: 'overview', labelKey: 'navOverview', icon: <Map className="w-4 h-4" /> },
    { id: 'details', labelKey: 'navDetails', icon: <Gauge className="w-4 h-4" /> },
    { id: 'stops', labelKey: 'navStops', icon: <Coffee className="w-4 h-4" /> },
    { id: 'simulation', labelKey: 'navSimulation', icon: <PlayCircle className={`w-4 h-4 ${isSimulating ? 'text-orange-400 animate-spin' : ''}`} /> },
    { id: 'summary', labelKey: 'navSummary', icon: <Award className="w-4 h-4" /> }
  ];

  return (
    <nav className="bg-white border-b border-stone-200 px-2 sm:px-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-1 sm:gap-2 py-2">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          const isDisabled = !hasActiveTrip && tab.id !== 'planner';

          return (
            <button
              key={tab.id}
              onClick={() => !isDisabled && onChangeTab(tab.id)}
              disabled={isDisabled}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-stone-900 text-white shadow-md'
                  : isDisabled
                  ? 'text-stone-300 cursor-not-allowed opacity-50'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              {tab.icon}
              <span>{getTranslation(language, tab.labelKey)}</span>
              {tab.id === 'simulation' && isSimulating && (
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

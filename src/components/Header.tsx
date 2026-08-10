import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../translations';
import { Compass, Globe, Sparkles, ShieldCheck } from 'lucide-react';

interface HeaderProps {
language: Language;
onToggleLanguage: () => void;
onQuickDemoClick: () => void;
}

export const Header: React.FC = ({
language,
onToggleLanguage,
onQuickDemoClick
}) => {
return (


{/\* Logo & Brand \*/}




```
    {/* Action Controls */}
    <div className="flex items-center gap-2">
      {/* Quick Demo Button */}
      <button
        onClick={onQuickDemoClick}
        className="bg-stone-900 hover:bg-stone-800 text-white border border-stone-800 text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-sm active:scale-95 uppercase tracking-wider"
        title="Load Madinah -> Riyadh Demo Trip"
      >
        <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
        <span className="hidden md:inline">Demo Trip</span>
        <span className="md:hidden">Demo</span>
      </button>

      {/* Language Toggle */}
      <button
        onClick={onToggleLanguage}
        className="bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all active:scale-95"
      >
        <Globe className="w-3.5 h-3.5 text-stone-500" />
        <span>{language === 'en' ? 'العربية' : 'English'}</span>
      </button>
    </div>
  </div>
</header>
```

);
};

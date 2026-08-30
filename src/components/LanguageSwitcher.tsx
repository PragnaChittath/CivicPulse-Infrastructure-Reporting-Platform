import React, { useState, useRef, useEffect } from 'react';
import {
  Globe,
  ChevronDown,
  Check,
  Search,
  Sparkles,
  MapPin,
  Languages,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageCode } from '../i18n/translations';

interface LanguageSwitcherProps {
  variant?: 'compact' | 'full' | 'header_pill';
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const { currentLanguage, currentLanguageOption, setLanguage, supportedLanguages, t } =
    useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      // Focus search input on open
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const filteredLanguages = supportedLanguages.filter(
    (lang) =>
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        id="btn-language-switcher"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border shadow-2xs select-none ${
          isOpen
            ? 'bg-blue-600/30 text-blue-200 border-blue-400/60 ring-2 ring-blue-500/20'
            : 'bg-slate-800/90 hover:bg-slate-750 text-slate-200 border-slate-700 hover:border-slate-600 hover:text-white'
        }`}
        aria-haspopup="true"
        aria-expanded={isOpen}
        title={t('switch_language')}
      >
        <Languages className="w-3.5 h-3.5 text-blue-400 shrink-0" />
        <div className="flex items-center gap-1">
          <span className="font-bold text-white text-xs">{currentLanguageOption.nativeName}</span>
          <span className="text-[10px] text-slate-400 hidden lg:inline font-normal">
            ({currentLanguageOption.name})
          </span>
        </div>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-blue-400' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu Panel */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-slate-100 divide-y divide-slate-800"
          role="menu"
          aria-orientation="vertical"
        >
          {/* Header */}
          <div className="p-3.5 bg-slate-950/90 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-none">
                    {t('regional_accessibility')}
                  </h4>
                  <span className="text-[10px] text-slate-400">
                    11 Major Indian National & State Languages
                  </span>
                </div>
              </div>
              <span className="text-[9px] font-bold bg-blue-900/60 text-blue-300 border border-blue-700/50 px-1.5 py-0.5 rounded">
                Pan-India
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search_language_placeholder')}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-sans"
              />
            </div>
          </div>

          {/* Quick Select Chips */}
          <div className="px-3 py-2 bg-slate-900/70 flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
            <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0">
              {t('popular_languages')}:
            </span>
            {['en', 'hi', 'kn', 'ta', 'te', 'mr'].map((code) => {
              const item = supportedLanguages.find((l) => l.code === code);
              if (!item) return null;
              const isSelected = currentLanguage === item.code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSelectLanguage(item.code)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap transition border ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-500 font-bold'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750 hover:text-white'
                  }`}
                >
                  {item.nativeName}
                </button>
              );
            })}
          </div>

          {/* Language Options List */}
          <div className="max-h-72 overflow-y-auto p-1.5 space-y-1">
            {filteredLanguages.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                No matching language found for "{searchQuery}"
              </div>
            ) : (
              filteredLanguages.map((lang) => {
                const isSelected = currentLanguage === lang.code;
                return (
                  <button
                    key={lang.code}
                    id={`lang-opt-${lang.code}`}
                    type="button"
                    onClick={() => handleSelectLanguage(lang.code)}
                    className={`w-full text-left p-2.5 rounded-xl transition flex items-center justify-between group ${
                      isSelected
                        ? 'bg-blue-600/20 border border-blue-500/40 text-white'
                        : 'hover:bg-slate-800/80 text-slate-300 hover:text-white border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                          isSelected
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-slate-800 text-slate-300 group-hover:bg-slate-700'
                        }`}
                      >
                        {lang.code.toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">
                            {lang.nativeName}
                          </span>
                          <span className="text-xs text-slate-400">({lang.name})</span>
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-2.5 h-2.5 text-slate-500 shrink-0" />
                          <span className="truncate max-w-[190px]">{lang.region}</span>
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Footer notice */}
          <div className="p-2.5 bg-slate-950/80 text-[10px] text-slate-400 flex items-center justify-between">
            <span>Instant UI & Grievance Translation</span>
            <span className="font-mono text-slate-500">ISO 639-1 Compliant</span>
          </div>
        </div>
      )}
    </div>
  );
};

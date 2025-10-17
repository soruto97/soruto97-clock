import React, { useState, useEffect, useCallback } from 'react';
import type { ClockSettings } from './types';
import { useTime } from './hooks/useTime';
import DigitalClock from './components/DigitalClock';
import AnalogClock from './components/AnalogClock';
import SettingsPanel from './components/SettingsPanel';
import { FONT_OPTIONS } from './constants';

const App: React.FC = () => {
  const [settings, setSettings] = useState<ClockSettings>(() => {
    const defaultSettings: ClockSettings = {
      clockType: 'digital',
      analogStyle: 'classic',
      digitalStyle: 'modern',
      showDate: true,
      showDayOfWeek: true,
      showSeconds: true,
      hourFormat: '12h-ampm',
      digitalSeparator: 'colon',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      backgroundColor: '#111827',
      fontFamily: 'font-sans',
      backgroundImage: null,
      backgroundBlur: 0,
      backgroundBrightness: 100,
      digitalTimeColor: '#E5E7EB',
      digitalDateColor: '#E5E7EB',
      digitalDayColor: '#E5E7EB',
      analogFrameColor: '#E5E7EB',
      analogTickColor: '#E5E7EB',
      analogHourHandColor: '#E5E7EB',
      analogMinuteHandColor: '#E5E7EB',
      analogSecondHandColor: '#EF4444',
      analogCenterDotColor: '#E5E7EB',
      analogMovement: 'sweep',
      dialBackgroundType: 'global',
      dialBackgroundColor: '#FFFFFF',
      dialBackgroundImage: null,
    };

    try {
      const savedSettings = localStorage.getItem('clockSettings');
      let loadedSettings = savedSettings ? JSON.parse(savedSettings) : {};
      
      // --- Start of Validation ---
      // This prevents crashes if localStorage contains invalid or outdated values.
      const VALID_SETTINGS: { [key in keyof ClockSettings]?: any[] } = {
        clockType: ['analog', 'digital'],
        analogStyle: ['classic', 'minimal', 'sporty'],
        digitalStyle: ['modern', 'compact', 'segment'],
        hourFormat: ['24h', '12h-jp', '12h-ampm'],
        digitalSeparator: ['colon', 'japanese'],
        fontFamily: FONT_OPTIONS.map(f => f.className),
        analogMovement: ['sweep', 'step'],
        dialBackgroundType: ['global', 'color', 'image'],
      };

      for (const key in VALID_SETTINGS) {
        const typedKey = key as keyof ClockSettings;
        if (loadedSettings[typedKey] && !VALID_SETTINGS[typedKey]!.includes(loadedSettings[typedKey])) {
            console.warn(`Invalid setting for ${key}: "${loadedSettings[typedKey]}". Reverting to default.`);
            delete loadedSettings[typedKey];
        }
      }
      // --- End of Validation ---


      // Compatibility layer for old settings
      if (typeof loadedSettings.use24HourFormat !== 'undefined') {
        loadedSettings.hourFormat = loadedSettings.use24HourFormat ? '24h' : '12h-ampm';
        delete loadedSettings.use24HourFormat;
      }
      
      if (loadedSettings.primaryColor) {
        const pc = loadedSettings.primaryColor;
        loadedSettings.digitalTimeColor = loadedSettings.digitalTimeColor ?? pc;
        loadedSettings.digitalDateColor = loadedSettings.digitalDateColor ?? pc;
        loadedSettings.digitalDayColor = loadedSettings.digitalDayColor ?? pc;
        loadedSettings.analogFrameColor = loadedSettings.analogFrameColor ?? pc;
        loadedSettings.analogTickColor = loadedSettings.analogTickColor ?? pc;
        loadedSettings.analogHourHandColor = loadedSettings.analogHourHandColor ?? pc;
        loadedSettings.analogMinuteHandColor = loadedSettings.analogMinuteHandColor ?? pc;
        loadedSettings.analogCenterDotColor = loadedSettings.analogCenterDotColor ?? pc;
        delete loadedSettings.primaryColor;
      }
      if (loadedSettings.secondaryColor) {
        loadedSettings.analogSecondHandColor = loadedSettings.analogSecondHandColor ?? loadedSettings.secondaryColor;
        delete loadedSettings.secondaryColor;
      }

      return { ...defaultSettings, ...loadedSettings };
    } catch (error) {
      console.error("Failed to parse settings from localStorage", error);
      // Fallback to default settings
      return defaultSettings;
    }
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const currentTime = useTime();

  useEffect(() => {
    localStorage.setItem('clockSettings', JSON.stringify(settings));
    document.body.style.backgroundColor = settings.backgroundColor;
  }, [settings]);

  const handleSettingsChange = useCallback((newSettings: Partial<ClockSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  return (
    <div className="relative w-screen h-screen flex items-center justify-center p-4">
      
      {/* Background Layer */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{ backgroundColor: settings.backgroundColor }}
      >
        {settings.backgroundImage && (
          <div
            aria-hidden="true"
            className="w-full h-full bg-cover bg-center transition-all"
            style={{
              backgroundImage: `url(${settings.backgroundImage})`,
              filter: `blur(${settings.backgroundBlur}px) brightness(${settings.backgroundBrightness}%)`,
            }}
          />
        )}
      </div>

      {/* UI Layer */}
      <div className="relative z-10">
        {settings.clockType === 'digital' ? (
          <DigitalClock time={currentTime} settings={settings} />
        ) : (
          <AnalogClock time={currentTime} settings={settings} />
        )}
      </div>

      <button
        onClick={() => setIsSettingsOpen(true)}
        className="absolute top-4 right-4 p-3 rounded-full text-gray-400 hover:bg-white/20 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white z-20"
        aria-label="Open settings"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsChange={handleSettingsChange}
      />
    </div>
  );
};

export default App;
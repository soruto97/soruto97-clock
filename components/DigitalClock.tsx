import React, { useMemo } from 'react';
import type { ClockSettings } from '../types';

interface DigitalClockProps {
  time: Date;
  settings: ClockSettings;
}

// Helper function to convert hex color to rgba
function hexToRgba(hex: string, alpha: number): string {
    if (!/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
        return `rgba(200, 200, 200, ${alpha})`; // Fallback color
    }
    let c = hex.substring(1).split('');
    if (c.length === 3) {
        c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    const num = parseInt('0x' + c.join(''), 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}


const DigitalClock: React.FC<DigitalClockProps> = ({ time, settings }) => {
  const {
    timezone,
    showSeconds,
    hourFormat,
    digitalSeparator,
    showDate,
    showDayOfWeek,
    digitalTimeColor,
    digitalDateColor,
    digitalDayColor,
    fontFamily,
    digitalStyle,
  } = settings;

  const timeParts = useMemo(() => {
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: showSeconds ? '2-digit' : undefined,
      hour12: hourFormat !== '24h',
    };
    // Use ja-JP-u-nu-latn for Japanese locale but with latin numbers (0-9)
    const locale = hourFormat === '12h-jp' ? 'ja-JP-u-nu-latn' : 'en-US';
    try {
      const formatter = new Intl.DateTimeFormat(locale, options);
      const parts = formatter.formatToParts(time);
      
      const getPart = (type: Intl.DateTimeFormatPartTypes) => parts.find(p => p.type === type)?.value || null;

      return {
          hour: getPart('hour'),
          minute: getPart('minute'),
          second: getPart('second'),
          dayPeriod: getPart('dayPeriod'),
      };
    } catch (e) {
      console.error("Error formatting time:", e);
      // Fallback to prevent crash
      return { hour: '00', minute: '00', second: '00', dayPeriod: ''};
    }
  }, [time, timezone, showSeconds, hourFormat]);

  const { hour, minute, second, dayPeriod } = timeParts;
  
  // This check prevents rendering issues on initial load or with invalid data
  if (!hour || !minute) {
    return null; 
  }

  const timeDisplayContent = () => {
      if (digitalSeparator === 'japanese') {
          let str = `${dayPeriod ? dayPeriod + ' ' : ''}${hour}時${minute}分`;
          if (showSeconds && second) {
              str += `${second}秒`;
          }
          return <>{str}</>;
      }

      // Default: colon separator
      return (
          <>
              {dayPeriod && <span className="mr-4">{dayPeriod}</span>}
              <span>{hour}:{minute}</span>
              {showSeconds && second && (
                  <span className="text-[50%] w-[3.2ch] text-left self-baseline">:{second}</span>
              )}
          </>
      );
  }

  const dateString = useMemo(() => {
    if (!showDate) return '';
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return new Intl.DateTimeFormat('default', options).format(time);
  }, [time, timezone, showDate]);

  const dayString = useMemo(() => {
    if (!showDayOfWeek) return '';
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      weekday: 'long',
    };
    return new Intl.DateTimeFormat('default', options).format(time);
  }, [time, timezone, showDayOfWeek]);

  const dateDisplay = (
    <div className={`${digitalStyle === 'compact' ? 'text-base md:text-xl lg:text-2xl' : 'text-xl md:text-3xl lg:text-4xl'}`}>
      {showDayOfWeek && <p style={{ color: digitalDayColor }}>{dayString}</p>}
      {showDate && <p style={{ color: digitalDateColor }}>{dateString}</p>}
    </div>
  );
  
  const h1ClassName = "font-bold tabular-nums flex items-baseline";
  
  if (digitalStyle === 'segment') {
    const ghostColor = hexToRgba(digitalTimeColor, 0.1);

    const commonH1Style: React.CSSProperties = {
        fontFamily: "'DSEG7 Classic', monospace",
        fontStyle: 'italic',
        letterSpacing: '0.05em',
        fontSize: 'clamp(2rem, 13vw, 7rem)',
    };

    // Actual time content, always in colon format for segment style
    const actualContent = (
      <>
        {dayPeriod && <span className="mr-4">{dayPeriod}</span>}
        <span>{hour}:{minute}</span>
        {showSeconds && second && (
            <span className="text-[50%] w-[3.2ch] text-left self-baseline">:{second}</span>
        )}
      </>
    );

    // Ghost background content, structured identically for perfect alignment
    const ghostContent = (
      <>
        {dayPeriod && <span className="mr-4">AM</span>}
        <span>88:88</span>
        {showSeconds && second && (
            <span className="text-[50%] w-[3.2ch] text-left self-baseline">:88</span>
        )}
      </>
    );
    
    return (
      <div className={`flex flex-col items-center justify-center text-center`}>
        <div className="relative grid">
          {/* Ghost Layer */}
          <h1 
            aria-hidden="true"
            className={`${h1ClassName} col-start-1 row-start-1`} 
            style={{...commonH1Style, color: ghostColor }}>
              {ghostContent}
          </h1>
          {/* Actual Time Layer */}
          <h1 className={`${h1ClassName} col-start-1 row-start-1`} style={{ 
            ...commonH1Style,
            color: digitalTimeColor,
            textShadow: `0 0 5px ${digitalTimeColor}, 0 0 10px ${digitalTimeColor}`
          }}>
            {actualContent}
          </h1>
        </div>
        <div className="h-4"></div>
        {dateDisplay}
      </div>
    );
  }
  
  if (digitalStyle === 'compact') {
    return (
       <div className={`flex flex-col items-center justify-center text-center transition-colors ${fontFamily}`}>
        <h1 className={h1ClassName} style={{ color: digitalTimeColor, fontSize: 'clamp(2rem, 10vw, 5rem)' }}>
          {timeDisplayContent()}
        </h1>
        <div className="h-2"></div>
        {dateDisplay}
      </div>
    );
  }

  // Modern style (default)
  return (
    <div className={`flex flex-col items-center justify-center text-center transition-colors ${fontFamily}`}>
      <h1 className={h1ClassName} style={{ color: digitalTimeColor, fontSize: 'clamp(2rem, 14vw, 8rem)' }}>
        {timeDisplayContent()}
      </h1>
      <div className="h-4"></div>
      {dateDisplay}
    </div>
  );
};

export default DigitalClock;
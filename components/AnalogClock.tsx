import React, { useMemo } from 'react';
import type { ClockSettings } from '../types';

interface AnalogClockProps {
  time: Date;
  settings: ClockSettings;
}

const AnalogClock: React.FC<AnalogClockProps> = ({ time, settings }) => {
  const { 
    showSeconds, 
    analogStyle,
    analogFrameColor,
    analogTickColor,
    analogHourHandColor,
    analogMinuteHandColor,
    analogSecondHandColor,
    analogCenterDotColor,
    analogMovement,
    timezone,
    dialBackgroundType,
    dialBackgroundColor,
    dialBackgroundImage
  } = settings;

  // Calculate time components based on the selected timezone for accuracy.
  const timeInTimezone = useMemo(() => {
    try {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: timezone,
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: false, // Use 24-hour format for easier calculations
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      const parts = formatter.formatToParts(time);
      
      const getPart = (type: Intl.DateTimeFormatPartTypes) => parseInt(parts.find(p => p.type === type)?.value || '0', 10);

      return {
        hours: getPart('hour'),
        minutes: getPart('minute'),
        seconds: getPart('second'),
      };
    } catch (e) {
      console.error("Error getting time for timezone:", e);
      // Fallback to local time to prevent crash
      return {
        hours: time.getHours(),
        minutes: time.getMinutes(),
        seconds: time.getSeconds(),
      };
    }
  }, [time, timezone]);
  
  const { hours, minutes, seconds } = timeInTimezone;
  const milliseconds = time.getMilliseconds();

  // 'sweep' (滑らか) の場合はミリ秒まで考慮し、'step' (小刻み) の場合は秒単位で計算
  const secondsWithFraction = analogMovement === 'sweep' ? seconds + milliseconds / 1000 : seconds;
  const minutesWithFraction = minutes + secondsWithFraction / 60;
  const hoursWithFraction = (hours % 12) + minutesWithFraction / 60;

  // CSS rotation starts from the 3 o'clock position (pointing right).
  // We need to offset by -90 degrees to make 12 o'clock the starting point.
  const secondsRotation = (secondsWithFraction / 60) * 360 - 90;
  const minutesRotation = (minutesWithFraction / 60) * 360 - 90;
  const hoursRotation = (hoursWithFraction / 12) * 360 - 90;

  const handStyles = {
    classic: { hour: 'h-[6px]', minute: 'h-[4px]', second: 'h-[2px]' },
    minimal: { hour: 'h-[4px]', minute: 'h-[2px]', second: 'h-[1px]' },
    sporty: { hour: 'h-[8px]', minute: 'h-[6px]', second: 'h-[3px]' },
  };
  const currentHandStyles = handStyles[analogStyle];

  const dialBackgroundStyle: React.CSSProperties = {};
  if (dialBackgroundType === 'color') {
    dialBackgroundStyle.backgroundColor = dialBackgroundColor;
  } else if (dialBackgroundType === 'image' && dialBackgroundImage) {
    dialBackgroundStyle.backgroundImage = `url(${dialBackgroundImage})`;
    dialBackgroundStyle.backgroundSize = 'cover';
    dialBackgroundStyle.backgroundPosition = 'center';
  }

  return (
    <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border-4 overflow-hidden" style={{ borderColor: analogFrameColor }}>
      {/* Dial Background Layer */}
      {dialBackgroundType !== 'global' && (
        <div 
          className="absolute inset-0 w-full h-full rounded-full"
          style={dialBackgroundStyle}
        ></div>
      )}

      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full z-20" style={{ backgroundColor: analogCenterDotColor }}></div>

      {/* Hour Hand */}
      <div
        className={`absolute top-1/2 left-1/2 w-[25%] ${currentHandStyles.hour} rounded-full origin-left transform -translate-y-1/2 z-10`}
        style={{
          backgroundColor: analogHourHandColor,
          transform: `rotate(${hoursRotation}deg)`,
        }}
      ></div>

      {/* Minute Hand */}
      <div
        className={`absolute top-1/2 left-1/2 w-[35%] ${currentHandStyles.minute} rounded-full origin-left transform -translate-y-1/2 z-10`}
        style={{
          backgroundColor: analogMinuteHandColor,
          transform: `rotate(${minutesRotation}deg)`,
        }}
      ></div>

      {/* Second Hand */}
      {showSeconds && (
        <div
          className={`absolute top-1/2 left-1/2 w-[40%] ${currentHandStyles.second} rounded-full origin-left transform -translate-y-1/2 z-10`}
          style={{
            backgroundColor: analogSecondHandColor,
            transform: `rotate(${secondsRotation}deg)`,
          }}
        ></div>
      )}

      {/* Markers & Numbers */}
      {analogStyle !== 'minimal' && Array.from({ length: 12 }).map((_, i) => {
        const isMajorHour = (i + 1) % 3 === 0;
        return (
          <div
            key={i}
            className="absolute w-full h-full z-10"
            style={{ transform: `rotate(${(i + 1) * 30}deg)` }}
          >
            {analogStyle === 'sporty' && isMajorHour ? (
              <span className="absolute top-[12px] left-1/2 -translate-x-1/2 font-bold text-2xl md:text-3xl" style={{ color: analogTickColor, transform: `rotate(-${(i + 1) * 30}deg)` }}>
                {i + 1}
              </span>
            ) : (
               <div
                className="absolute top-[5px] left-1/2 -translate-x-1/2 w-1 h-4 md:w-1.5 md:h-6 rounded-full"
                style={{ backgroundColor: analogTickColor }}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AnalogClock;
export interface ClockSettings {
  clockType: 'analog' | 'digital';
  analogStyle: 'classic' | 'minimal' | 'sporty';
  digitalStyle: 'modern' | 'compact' | 'segment';
  showDate: boolean;
  showDayOfWeek: boolean;
  showSeconds: boolean;
  hourFormat: '24h' | '12h-jp' | '12h-ampm';
  digitalSeparator: 'colon' | 'japanese';
  timezone: string;
  backgroundColor: string;
  fontFamily: string;
  backgroundImage: string | null;
  backgroundBlur: number;
  backgroundBrightness: number;

  // Digital clock colors
  digitalTimeColor: string;
  digitalDateColor: string;
  digitalDayColor: string;

  // Analog clock colors
  analogFrameColor: string;
  analogTickColor: string;
  analogHourHandColor: string;
  analogMinuteHandColor: string;
  analogSecondHandColor: string;
  analogCenterDotColor: string;
  analogMovement: 'sweep' | 'step';

  // Analog clock dial background
  dialBackgroundType: 'global' | 'color' | 'image';
  dialBackgroundColor: string;
  dialBackgroundImage: string | null;
}
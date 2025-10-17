import React, { useRef } from 'react';
import type { ClockSettings } from '../types';
import { TIMEZONE_OPTIONS, FONT_OPTIONS, ANALOG_STYLE_OPTIONS, DIGITAL_STYLE_OPTIONS } from '../constants';
import ToggleSwitch from './ToggleSwitch';
import ColorPicker from './ColorPicker';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ClockSettings;
  onSettingsChange: (newSettings: Partial<ClockSettings>) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose, settings, onSettingsChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dialFileInputRef = useRef<HTMLInputElement>(null);
  
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    onSettingsChange({ [name]: value });
  };
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'backgroundImage' | 'dialBackgroundImage') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target && typeof event.target.result === 'string') {
          onSettingsChange({ [target]: event.target.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const isDigital = settings.clockType === 'digital';

  const hourFormatOptions = [
    { id: '12h-ampm', name: 'AM/PM' },
    { id: '12h-jp', name: '午前/午後' },
    { id: '24h', name: '24時間' },
  ];

  const separatorOptions = [
    { id: 'colon', name: 'コロン (:)' },
    { id: 'japanese', name: '漢字 (時分秒)' },
  ];

  const dialBackgroundOptions = [
    { id: 'global', name: '全体と同じ' },
    { id: 'color', name: '単色' },
    { id: 'image', name: '画像' },
  ];


  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-gray-900/95 backdrop-blur-sm shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">設定</h2>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-grow overflow-y-auto space-y-6 pr-2">
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-indigo-400">時計の種類</h3>
              <div className="grid grid-cols-2 gap-2 p-1 bg-gray-800 rounded-lg">
                <button 
                  onClick={() => onSettingsChange({ clockType: 'digital' })}
                  className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.clockType === 'digital' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                  デジタル
                </button>
                <button 
                  onClick={() => onSettingsChange({ clockType: 'analog' })}
                  className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.clockType === 'analog' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                  アナログ
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-indigo-400">デザイン</h3>
              <div className="grid grid-cols-3 gap-2 p-1 bg-gray-800 rounded-lg">
                {isDigital ? (
                  DIGITAL_STYLE_OPTIONS.map(style => (
                    <button
                      key={style.id}
                      onClick={() => onSettingsChange({ digitalStyle: style.id })}
                      className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.digitalStyle === style.id ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                      {style.name}
                    </button>
                  ))
                ) : (
                  ANALOG_STYLE_OPTIONS.map(style => (
                     <button
                      key={style.id}
                      onClick={() => onSettingsChange({ analogStyle: style.id })}
                      className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.analogStyle === style.id ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                      {style.name}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-4">
               <h3 className="text-lg font-semibold text-indigo-400">表示</h3>
               <ToggleSwitch label="日付を表示" checked={settings.showDate} onChange={(val) => onSettingsChange({ showDate: val })} />
               <ToggleSwitch label="曜日を表示" checked={settings.showDayOfWeek} onChange={(val) => onSettingsChange({ showDayOfWeek: val })} />
               <ToggleSwitch label="秒を表示" checked={settings.showSeconds} onChange={(val) => onSettingsChange({ showSeconds: val })} />
            </div>

            {isDigital && (
              <>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-indigo-400">時刻フォーマット</h3>
                  <div className="grid grid-cols-3 gap-2 p-1 bg-gray-800 rounded-lg">
                    {hourFormatOptions.map(option => (
                      <button
                        key={option.id}
                        onClick={() => onSettingsChange({ hourFormat: option.id as ClockSettings['hourFormat'] })}
                        className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.hourFormat === option.id ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>
                 <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-indigo-400">区切り文字</h3>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-gray-800 rounded-lg">
                    {separatorOptions.map(option => (
                      <button
                        key={option.id}
                        onClick={() => onSettingsChange({ digitalSeparator: option.id as ClockSettings['digitalSeparator'] })}
                        className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.digitalSeparator === option.id ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-indigo-400">デザイン設定</h3>
              
              {isDigital ? (
                <>
                  <ColorPicker label="時刻の色" value={settings.digitalTimeColor} onChange={(val) => onSettingsChange({ digitalTimeColor: val })} />
                  <ColorPicker label="日付の色" value={settings.digitalDateColor} onChange={(val) => onSettingsChange({ digitalDateColor: val })} />
                  <ColorPicker label="曜日の色" value={settings.digitalDayColor} onChange={(val) => onSettingsChange({ digitalDayColor: val })} />
                  <div>
                    <label htmlFor="fontFamily" className="block text-gray-300 mb-2">フォント</label>
                    <select
                      id="fontFamily"
                      name="fontFamily"
                      value={settings.fontFamily}
                      onChange={handleSelectChange}
                      className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      {FONT_OPTIONS.map(font => <option key={font.name} value={font.className}>{font.name}</option>)}
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <h4 className="text-md font-semibold text-gray-400 pt-2">運針タイプ</h4>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-gray-800 rounded-lg">
                        <button
                          onClick={() => onSettingsChange({ analogMovement: 'sweep' })}
                          className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.analogMovement === 'sweep' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                          滑らか
                        </button>
                        <button
                          onClick={() => onSettingsChange({ analogMovement: 'step' })}
                          className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.analogMovement === 'step' ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                          小刻み
                        </button>
                    </div>
                  </div>
                  <ColorPicker label="フレームの色" value={settings.analogFrameColor} onChange={(val) => onSettingsChange({ analogFrameColor: val })} />
                  <ColorPicker label="メモリ・数字の色" value={settings.analogTickColor} onChange={(val) => onSettingsChange({ analogTickColor: val })} />
                  <ColorPicker label="時針の色" value={settings.analogHourHandColor} onChange={(val) => onSettingsChange({ analogHourHandColor: val })} />
                  <ColorPicker label="分針の色" value={settings.analogMinuteHandColor} onChange={(val) => onSettingsChange({ analogMinuteHandColor: val })} />
                  <ColorPicker label="秒針の色" value={settings.analogSecondHandColor} onChange={(val) => onSettingsChange({ analogSecondHandColor: val })} />
                  <ColorPicker label="中心点の色" value={settings.analogCenterDotColor} onChange={(val) => onSettingsChange({ analogCenterDotColor: val })} />
                  <div className="space-y-4 pt-2">
                    <h4 className="text-md font-semibold text-gray-400">文字盤の背景</h4>
                    <div className="grid grid-cols-3 gap-2 p-1 bg-gray-800 rounded-lg">
                      {dialBackgroundOptions.map(option => (
                        <button
                          key={option.id}
                          onClick={() => onSettingsChange({ dialBackgroundType: option.id as ClockSettings['dialBackgroundType'] })}
                          className={`py-2 rounded-md text-sm font-medium transition-colors ${settings.dialBackgroundType === option.id ? 'bg-indigo-600 text-white' : 'text-gray-300 hover:bg-gray-700'}`}>
                          {option.name}
                        </button>
                      ))}
                    </div>
                    {settings.dialBackgroundType === 'color' && (
                      <ColorPicker label="文字盤の色" value={settings.dialBackgroundColor} onChange={(val) => onSettingsChange({ dialBackgroundColor: val })} />
                    )}
                    {settings.dialBackgroundType === 'image' && (
                      <>
                        <input
                          type="file"
                          ref={dialFileInputRef}
                          onChange={(e) => handleImageUpload(e, 'dialBackgroundImage')}
                          accept="image/*"
                          className="hidden"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => dialFileInputRef.current?.click()}
                            className="w-full py-2 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
                          >
                            画像を選択
                          </button>
                          {settings.dialBackgroundImage && (
                            <button
                              onClick={() => onSettingsChange({ dialBackgroundImage: null })}
                              className="w-full py-2 px-4 bg-red-800/80 hover:bg-red-700/80 text-white rounded-lg transition-colors text-sm"
                            >
                              画像を削除
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-indigo-400">画面全体の背景</h3>
              <ColorPicker label="背景色" value={settings.backgroundColor} onChange={(val) => onSettingsChange({ backgroundColor: val })} />
              <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => handleImageUpload(e, 'backgroundImage')}
                accept="image/*"
                className="hidden"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
                >
                  画像を選択
                </button>
                {settings.backgroundImage && (
                  <button
                    onClick={() => onSettingsChange({ backgroundImage: null })}
                    className="w-full py-2 px-4 bg-red-800/80 hover:bg-red-700/80 text-white rounded-lg transition-colors text-sm"
                  >
                    画像を削除
                  </button>
                )}
              </div>
              <div>
                <label htmlFor="backgroundBlur" className="flex justify-between text-gray-300 mb-2">
                  <span>ぼかし</span>
                  <span>{settings.backgroundBlur}px</span>
                </label>
                <input
                  id="backgroundBlur"
                  type="range"
                  min="0"
                  max="40"
                  step="1"
                  value={settings.backgroundBlur}
                  onChange={(e) => onSettingsChange({ backgroundBlur: parseInt(e.target.value, 10) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div>
                <label htmlFor="backgroundBrightness" className="flex justify-between text-gray-300 mb-2">
                  <span>明るさ</span>
                  <span>{settings.backgroundBrightness}%</span>
                </label>
                <input
                  id="backgroundBrightness"
                  type="range"
                  min="0"
                  max="200"
                  step="1"
                  value={settings.backgroundBrightness}
                  onChange={(e) => onSettingsChange({ backgroundBrightness: parseInt(e.target.value, 10) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>


            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-indigo-400">タイムゾーン</h3>
               <div>
                  <label htmlFor="timezone" className="sr-only">Timezone</label>
                  <select
                    id="timezone"
                    name="timezone"
                    value={settings.timezone}
                    onChange={handleSelectChange}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {TIMEZONE_OPTIONS.map(tz => <option key={tz} value={tz}>{tz}</option>)}
                  </select>
                </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsPanel;
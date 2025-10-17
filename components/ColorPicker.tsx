
import React from 'react';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ label, value, onChange }) => {
  return (
    <label className="flex items-center justify-between">
      <span className="text-gray-300">{label}</span>
      <div className="relative w-10 h-10 rounded-full border-2 border-gray-500 overflow-hidden cursor-pointer" style={{ backgroundColor: value }}>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </label>
  );
};

export default ColorPicker;

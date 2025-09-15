import React from 'react';
import { Plus, Minus } from 'lucide-react';

const AccessibilityControls = ({ fontSize, setFontSize, highContrast, setHighContrast, voiceEnabled, setVoiceEnabled }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
      <h3 className="text-lg font-semibold mb-4 text-white">Accessibility Settings</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-300" style={{ fontSize: `${fontSize}px` }}>Font Size</span>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setFontSize(Math.max(12, fontSize - 2))}
              className="p-1 bg-gray-700 rounded hover:bg-gray-600 text-gray-300"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center text-white">{fontSize}</span>
            <button 
              onClick={() => setFontSize(Math.min(24, fontSize + 2))}
              className="p-1 bg-gray-700 rounded hover:bg-gray-600 text-gray-300"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-300" style={{ fontSize: `${fontSize}px` }}>High Contrast</span>
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`w-12 h-6 rounded-full transition-colors duration-300 ${
              highContrast ? 'bg-purple-600' : 'bg-gray-600'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transform transition-transform duration-300 ${
              highContrast ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-300" style={{ fontSize: `${fontSize}px` }}>Voice Guidance</span>
          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`w-12 h-6 rounded-full transition-colors duration-300 ${
              voiceEnabled ? 'bg-purple-600' : 'bg-gray-600'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full transform transition-transform duration-300 ${
              voiceEnabled ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccessibilityControls;
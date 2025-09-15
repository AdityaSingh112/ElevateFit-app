import React from 'react';
import { User, Volume2 } from 'lucide-react';
import { FaMusic } from 'react-icons/fa';

const Topbar = ({ highContrast, fontSize, voiceEnabled, setIsMusicPlayerOpen }) => {
  return (
    <div className={`p-4 ${highContrast ? 'bg-black' : 'bg-gray-800/95'} backdrop-blur-sm sticky top-0 z-10 shadow-lg`}>
      <div className="flex items-center justify-between">
        <h1 className={`text-xl font-bold ${highContrast ? 'text-white' : 'text-white'}`} 
            style={{ fontSize: `${fontSize+4}px` }}>
          FitLife Pro
        </h1>
        <div className="flex items-center gap-2">
          {voiceEnabled && <Volume2 className="text-purple-400" size={20} />}
          
          <button 
            onClick={() => setIsMusicPlayerOpen(true)}
            className="p-2 rounded-full bg-gray-700 hover:bg-purple-600 transition-colors duration-300"
          >
            <FaMusic className="text-purple-400 hover:text-white" size={18} />
          </button>
          
          <User className="text-purple-400" size={24} />
        </div>
      </div>
    </div>
  );
};

export default Topbar;
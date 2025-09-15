import React from 'react';
import { Activity, Heart, Zap, Trophy } from 'lucide-react';

const MetricCard = ({ icon, title, value, unit, color, fontSize }) => {
  const getIconColor = (borderColor) => {
    switch(borderColor) {
      case 'border-purple-500': return 'text-purple-400';
      case 'border-pink-500': return 'text-pink-400';
      case 'border-cyan-500': return 'text-cyan-400';
      case 'border-green-500': return 'text-green-400';
      default: return 'text-purple-400';
    }
  };

  const IconComponent = {
    Activity,
    Heart,
    Zap,
    Trophy
  }[icon];

  return (
    <div className={`bg-gray-800 rounded-xl p-6 shadow-lg border-l-4 ${color} transform hover:scale-105 transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium" style={{ fontSize: `${fontSize-2}px` }}>{title}</p>
          <p className="text-2xl font-bold text-white mt-1" style={{ fontSize: `${fontSize+8}px` }}>
            {value} <span className="text-sm text-gray-400">{unit}</span>
          </p>
        </div>
        <IconComponent className={getIconColor(color)} size={32} />
      </div>
    </div>
  );
};

export default MetricCard;
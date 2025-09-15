import React from 'react';
import { Play, Download } from 'lucide-react';

const WorkoutCard = ({ title, duration, difficulty, type, offline, fontSize }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-700">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-white" style={{ fontSize: `${fontSize}px` }}>{title}</h3>
        {offline && <Download className="text-green-400" size={16} />}
      </div>
      <div className="flex justify-between items-center text-sm text-gray-400 mb-3">
        <span>{duration} min</span>
        <span className={`px-2 py-1 rounded-full text-xs ${
          difficulty === 'Beginner' ? 'bg-green-900 text-green-400' :
          difficulty === 'Intermediate' ? 'bg-yellow-900 text-yellow-400' :
          'bg-red-900 text-red-400'
        }`}>
          {difficulty}
        </span>
      </div>
      <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center justify-center gap-2">
        <Play size={16} />
        Start Workout
      </button>
    </div>
  );
};

export default WorkoutCard;
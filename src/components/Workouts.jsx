import React from 'react';
import WorkoutCard from './WorkoutCard';

const Workouts = ({ fontSize }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white" style={{ fontSize: `${fontSize+8}px` }}>Workouts</h2>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300">
          Create Custom
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Recommended for You</h3>
        <div className="grid gap-4">
          <WorkoutCard 
            title="Morning Yoga Flow" 
            duration={20} 
            difficulty="Beginner" 
            type="Flexibility"
            offline={true}
            fontSize={fontSize}
          />
          <WorkoutCard 
            title="HIIT Cardio Blast" 
            duration={15} 
            difficulty="Intermediate" 
            type="Cardio"
            fontSize={fontSize}
          />
          <WorkoutCard 
            title="Strength Training" 
            duration={30} 
            difficulty="Advanced" 
            type="Strength"
            offline={true}
            fontSize={fontSize}
          />
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Accessible Workouts</h3>
        <div className="grid gap-4">
          <WorkoutCard 
            title="Chair-based Exercises" 
            duration={25} 
            difficulty="Beginner" 
            type="Adaptive"
            offline={true}
            fontSize={fontSize}
          />
          <WorkoutCard 
            title="Water Aerobics Guide" 
            duration={35} 
            difficulty="Beginner" 
            type="Adaptive"
            fontSize={fontSize}
          />
        </div>
      </div>
    </div>
  );
};

export default Workouts;
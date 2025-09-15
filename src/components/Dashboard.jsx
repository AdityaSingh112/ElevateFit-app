import React from 'react';
import { Wifi, WifiOff, Bell, Watch, Smartphone } from 'lucide-react';
import MetricCard from './MetricCard';

const Dashboard = ({ isOffline, workoutData, fontSize, connectedDevices, userProfile }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-gray-800 rounded-xl p-4 shadow-lg">
        <div className="flex items-center gap-2">
          {isOffline ? <WifiOff className="text-red-400" size={20} /> : <Wifi className="text-green-400" size={20} />}
          <span className={`text-sm ${isOffline ? 'text-red-400' : 'text-green-400'}`}>
            {isOffline ? 'Offline Mode' : 'Connected'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Bell className="text-cyan-400" size={20} />
          <span className="text-sm text-gray-400">3 notifications</span>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2" style={{ fontSize: `${fontSize+8}px` }}>
          Welcome back, {userProfile.name}!
        </h1>
        <p style={{ fontSize: `${fontSize}px` }}>Ready to crush your fitness goals today?</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <MetricCard 
          icon="Activity" 
          title="Steps Today" 
          value={workoutData.steps.toLocaleString()} 
          unit="steps" 
          color="border-purple-500"
          fontSize={fontSize}
        />
        <MetricCard 
          icon="Heart" 
          title="Heart Rate" 
          value={workoutData.heartRate} 
          unit="bpm" 
          color="border-pink-500"
          fontSize={fontSize}
        />
        <MetricCard 
          icon="Zap" 
          title="Calories Burned" 
          value={workoutData.calories} 
          unit="kcal" 
          color="border-cyan-500"
          fontSize={fontSize}
        />
        <MetricCard 
          icon="Trophy" 
          title="Workouts This Week" 
          value={workoutData.workouts} 
          unit="sessions" 
          color="border-green-500"
          fontSize={fontSize}
        />
      </div>

      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Connected Devices</h3>
        <div className="space-y-3">
          {connectedDevices.map((device, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                {device.includes('Watch') ? <Watch className="text-purple-400" size={20} /> : <Smartphone className="text-cyan-400" size={20} />}
                <span className="text-white" style={{ fontSize: `${fontSize}px` }}>{device}</span>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
          ))}
          <button className="w-full border-2 border-dashed border-gray-600 rounded-lg p-3 text-gray-400 hover:border-purple-500 hover:text-purple-400 transition-colors">
            + Add Device
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import AccessibilityControls from './AccessibilityControls';

const Settings = ({ 
  userProfile, 
  setUserProfile, 
  fontSize, 
  setFontSize, 
  highContrast, 
  setHighContrast, 
  voiceEnabled, 
  setVoiceEnabled 
}) => {
  if (!userProfile) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white" style={{ fontSize: `${fontSize+8}px` }}>Settings</h2>
      
      {/* Profile Settings */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
            <input 
              type="text" 
              value={userProfile.name}
              onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
              className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 text-white"
              style={{ fontSize: `${fontSize}px` }}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Age Group</label>
            <select 
              value={userProfile.age}
              onChange={(e) => setUserProfile({...userProfile, age: e.target.value})}
              className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 text-white"
              style={{ fontSize: `${fontSize}px` }}
            >
              <option value="teen">Teen (13-19)</option>
              <option value="adult">Adult (20-59)</option>
              <option value="senior">Senior (60+)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Fitness Level</label>
            <select 
              value={userProfile.fitnessLevel}
              onChange={(e) => setUserProfile({...userProfile, fitnessLevel: e.target.value})}
              className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 text-white"
              style={{ fontSize: `${fontSize}px` }}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      <AccessibilityControls 
        fontSize={fontSize}
        setFontSize={setFontSize}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
      />

      {/* Government Health Integration */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Health Data Integration</h3>
        <div className="space-y-4">
          <div className="p-4 border border-green-500 rounded-lg bg-gradient-to-r from-green-900/50 to-emerald-900/50">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-green-300">ABHA Health ID</h4>
                <p className="text-sm text-green-400">Link your Ayushman Bharat Health Account</p>
              </div>
              <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300">
                Connect
              </button>
            </div>
          </div>
          <div className="p-4 border border-cyan-500 rounded-lg bg-gradient-to-r from-cyan-900/50 to-blue-900/50">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-cyan-300">Government Health Data</h4>
                <p className="text-sm text-cyan-400">Access local health facilities and programs</p>
              </div>
              <button className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-cyan-700 hover:to-blue-700 transition-all duration-300">
                Enable
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data Sync Settings */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Data & Sync</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-300" style={{ fontSize: `${fontSize}px` }}>Auto-sync when online</span>
            <button className="w-12 h-6 bg-purple-600 rounded-full">
              <div className="w-5 h-5 bg-white rounded-full transform translate-x-6" />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300" style={{ fontSize: `${fontSize}px` }}>Download workouts for offline</span>
            <button className="w-12 h-6 bg-purple-600 rounded-full">
              <div className="w-5 h-5 bg-white rounded-full transform translate-x-6" />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300" style={{ fontSize: `${fontSize}px` }}>Share data with healthcare providers</span>
            <button className="w-12 h-6 bg-gray-600 rounded-full">
              <div className="w-5 h-5 bg-white rounded-full transform translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
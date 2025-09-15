import React from 'react';
import { Home, Activity, Users, Settings, Sword } from 'lucide-react';

const NavButton = ({ icon: Icon, label, tabKey, count, activeTab, setActiveTab, fontSize }) => (
  <button
    onClick={() => setActiveTab(tabKey)}
    className={`flex flex-col items-center p-3 rounded-lg transition-all duration-300 relative ${
      activeTab === tabKey 
        ? 'bg-purple-600 text-white shadow-lg transform scale-105' 
        : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-purple-400'
    }`}
    style={{ fontSize: `${fontSize}px` }}
  >
    <Icon size={24} />
    <span className="text-xs mt-1 font-medium">{label}</span>
    {count && (
      <span className="absolute -top-1 -right-1 bg-cyan-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
        {count}
      </span>
    )}
  </button>
);

const BottomNav = ({ activeTab, setActiveTab, fontSize }) => {
  return (
    <div className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-gray-800/95 backdrop-blur-sm shadow-2xl rounded-t-2xl p-4`}>
      <div className="grid grid-cols-5 gap-2">
        <NavButton 
          icon={Home} 
          label="Dashboard" 
          tabKey="dashboard" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          fontSize={fontSize}
        />
        <NavButton 
          icon={Activity} 
          label="Workouts" 
          tabKey="workouts" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          fontSize={fontSize}
        />
        <NavButton 
          icon={Users} 
          label="Community" 
          tabKey="community" 
          count={2}
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          fontSize={fontSize}
        />
        <NavButton 
          icon={Sword} 
          label="FitQuest" 
          tabKey="fitquest" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          fontSize={fontSize}
        />
        <NavButton 
          icon={Settings} 
          label="Settings" 
          tabKey="settings" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          fontSize={fontSize}
        />
      </div>
    </div>
  );
};

export default BottomNav;
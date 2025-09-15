import React, { useState, useEffect } from 'react';
import Topbar from './components/Topbar';
import BottomNav from './components/BottomNav';
import MainContent from './components/MainContent';
import MusicPlayer from './components/MusicPlayer';
import FitQuest from './components/FitQuest';
import { Volume2 } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOffline, setIsOffline] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    age: 30,
    fitnessLevel: 'intermediate',
    accessibility: 'none'
  });
  const [workoutData, setWorkoutData] = useState({
    steps: 8450,
    heartRate: 72,
    calories: 320,
    workouts: 15
  });
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [connectedDevices, setConnectedDevices] = useState(['Apple Watch', 'Fitbit Charge']);
  const [isMusicPlayerOpen, setIsMusicPlayerOpen] = useState(false);
  const [musicPlayerState, setMusicPlayerState] = useState('disconnected');

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      highContrast ? 'bg-black text-white' : 'bg-gray-900'
    }`}>
      <div className="max-w-md mx-auto bg-transparent min-h-screen">
        <Topbar 
          highContrast={highContrast}
          fontSize={fontSize}
          voiceEnabled={voiceEnabled}
          setIsMusicPlayerOpen={setIsMusicPlayerOpen}
        />
        
        {activeTab === 'fitquest' ? (
          <FitQuest />
        ) : (
          <MainContent 
            activeTab={activeTab}
            isOffline={isOffline}
            userProfile={userProfile}
            setUserProfile={setUserProfile}
            workoutData={workoutData}
            fontSize={fontSize}
            setFontSize={setFontSize}
            highContrast={highContrast}
            setHighContrast={setHighContrast}
            voiceEnabled={voiceEnabled}
            setVoiceEnabled={setVoiceEnabled}
            connectedDevices={connectedDevices}
          />
        )}
        
        <BottomNav 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          fontSize={fontSize}
        />
        
        {voiceEnabled && (
          <div className="fixed top-20 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-full shadow-lg animate-pulse">
            <Volume2 size={16} />
          </div>
        )}

        {isOffline && (
          <div className="fixed top-20 left-4 bg-gradient-to-r from-orange-600 to-red-600 text-white px-3 py-1 rounded-full shadow-lg text-sm">
            Offline Mode
          </div>
        )}
        
        {isMusicPlayerOpen && (
          <MusicPlayer 
            musicPlayerState={musicPlayerState}
            setMusicPlayerState={setMusicPlayerState}
            setIsMusicPlayerOpen={setIsMusicPlayerOpen}
          />
        )}
      </div>
    </div>
  );
};

export default App;
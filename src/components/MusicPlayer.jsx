import React from 'react';
import { X, Play, Pause, SkipBack, SkipForward } from 'lucide-react';

const MusicPlayer = ({ musicPlayerState, setMusicPlayerState, setIsMusicPlayerOpen }) => {
  const handleConnect = (service) => {
    console.log(`Attempting to connect to ${service}...`);
    setMusicPlayerState('connected');
  };

  const handleControlClick = (action) => {
    console.log(`${action} button clicked`);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">
            {musicPlayerState === 'disconnected' ? 'Connect Your Music' : 'Now Playing'}
          </h2>
          <button 
            onClick={() => setIsMusicPlayerOpen(false)}
            className="text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {musicPlayerState === 'disconnected' ? (
          <div className="space-y-4">
            <p className="text-gray-300 text-center">Connect your music service to play during workouts</p>
            <div className="grid gap-3">
              <button 
                onClick={() => handleConnect('Spotify')}
                className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <span>Connect to Spotify</span>
              </button>
              <button 
                onClick={() => handleConnect('Amazon Music')}
                className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <span>Connect to Amazon Music</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-4xl">🎵</span>
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-xl font-bold text-white">Power Hour Hits</h3>
              <p className="text-gray-400">ElevateFit Radio</p>
            </div>

            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '35%' }}></div>
            </div>

            <div className="flex justify-center items-center gap-6">
              <button 
                onClick={() => handleControlClick('Previous')}
                className="text-gray-400 hover:text-white p-2"
              >
                <SkipBack size={24} />
              </button>
              <button 
                onClick={() => handleControlClick('Play/Pause')}
                className="bg-purple-600 text-white p-4 rounded-full hover:bg-purple-700"
              >
                <Play size={24} />
              </button>
              <button 
                onClick={() => handleControlClick('Next')}
                className="text-gray-400 hover:text-white p-2"
              >
                <SkipForward size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MusicPlayer;
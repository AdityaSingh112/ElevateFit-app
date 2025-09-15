import React from 'react';

const Community = ({ fontSize }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white" style={{ fontSize: `${fontSize+8}px` }}>Community</h2>
      
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Leaderboard</h3>
        <div className="space-y-3">
          {[
            { name: 'Sarah M.', steps: 12450, rank: 1 },
            { name: 'You', steps: 8450, rank: 2 },
            { name: 'Mike R.', steps: 7890, rank: 3 }
          ].map((user, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${
                  user.rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : 
                  user.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-600' : 
                  'bg-gradient-to-r from-orange-400 to-orange-600'
                }`}>
                  {user.rank}
                </span>
                <span className="text-white" style={{ fontSize: `${fontSize}px` }}>{user.name}</span>
              </div>
              <span className="text-cyan-400 font-semibold">{user.steps.toLocaleString()} steps</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">Active Challenges</h3>
        <div className="space-y-4">
          <div className="p-4 border border-purple-500 rounded-lg bg-gradient-to-r from-purple-900/50 to-pink-900/50">
            <h4 className="font-semibold text-purple-300">10K Steps Daily - Week 1</h4>
            <p className="text-sm text-purple-400 mt-1">5 days remaining</p>
            <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>
        </div>
    </div>
  );
};

export default Community;
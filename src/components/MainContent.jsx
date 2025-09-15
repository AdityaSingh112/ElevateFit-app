import React from 'react';
import Dashboard from './Dashboard';
import Workouts from './Workouts';
import Community from './Community';
import Settings from './Settings';
import FitQuest from './FitQuest';

const MainContent = ({ activeTab, ...props }) => {
  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard {...props} />;
      case 'workouts':
        return <Workouts {...props} />;
      case 'community':
        return <Community {...props} />;
      case 'fitquest':
        return <FitQuest />;
      case 'settings':
        return <Settings {...props} />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="p-4 pb-24">
      {renderContent()}
    </div>
  );
};

export default MainContent;
import React from 'react';
import './HelloCloud.css'; 

const HelloCloud: React.FC = () => {
  const currentDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="cloud-card">
      <div className="cloud-icon">☁️</div>
      
      <h1 className="cloud-title">HelloCloud!</h1>
      
      <p className="cloud-subtitle">
        Deployment Successful. <br />
        This React application is live on the cloud.
      </p>

      <div className="date-badge">
        {currentDate}
      </div>

      <div className="status-indicator">
        <span className="dot"></span>
        System Operational
      </div>
    </div>
  );
};

export default HelloCloud;
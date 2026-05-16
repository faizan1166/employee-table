import React from 'react';
import './CustomLoader.css';

const CustomLoader: React.FC = () => {
  return (
    <div className="custom-loader-overlay">
      <div className="loader-content">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    </div>
  );
};

export default CustomLoader;

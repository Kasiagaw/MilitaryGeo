import React from 'react';
import './StylePanel.css';

const StylePanel = ({ styleConfig, setStyleConfig }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStyleConfig(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="style-panel">
      <h3>Styl warstwy</h3>
      <div className="input-group">
        <label>Kolor:</label>
        <input 
          type="color" 
          name="color" 
          value={styleConfig.color} 
          onChange={handleChange} 
        />
      </div>
      <div className="input-group">
        <label>Grubość: {styleConfig.weight}</label>
        <input 
          type="range" 
          name="weight" 
          min="1" max="20" 
          value={styleConfig.weight} 
          onChange={handleChange} 
        />
      </div>
      <div className="input-group">
        <label>Przezroczystość: {styleConfig.opacity}</label>
        <input 
          type="range" 
          name="opacity" 
          min="0" max="1" step="0.1" 
          value={styleConfig.opacity} 
          onChange={handleChange} 
        />
      </div>
    </div>
  );
};

export default StylePanel;
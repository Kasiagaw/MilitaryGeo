import React from 'react';
import './StylePanel.css';

interface StylePanelProps {
  styleConfig: {
    color: string;
    weight: number;
    opacity: number;
  };
  setStyleConfig: React.Dispatch<React.SetStateAction<{
    color: string;
    weight: number;
    opacity: number;
  }>>;
}

export default function StylePanel({ styleConfig, setStyleConfig }: StylePanelProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStyleConfig((prev) => ({
      ...prev,
      [name]: name === 'color' ? value : parseFloat(value)
    }));
  };

  return (
    <div className="style-panel-container">
      <h3>Styl warstwy</h3>
      <div className="style-input-group">
        <label>Kolor:</label>
        <input type="color" name="color" value={styleConfig.color} onChange={handleChange} />
      </div>
      <div className="style-input-group">
        <label>Grubość: {styleConfig.weight}px</label>
        <input type="range" name="weight" min="1" max="15" value={styleConfig.weight} onChange={handleChange} />
      </div>
      <div className="style-input-group">
        <label>Przezroczystość: {Math.round(styleConfig.opacity * 100)}%</label>
        <input type="range" name="opacity" min="0" max="1" step="0.1" value={styleConfig.opacity} onChange={handleChange} />
      </div>
    </div>
  );
}
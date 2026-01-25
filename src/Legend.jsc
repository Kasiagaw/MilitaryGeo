import React from 'react';
import './Legend.css';

const Legend = ({ selctedType, data}) => {

    const count = data.filter( obj => obj.properties?.type == selectedType).length;

    return (
        <div className = "legend-container">
        <h3>Legenda</h3>
      <p><strong>Typ:</strong> {selectedType || 'Wszystkie'}</p>
      <p><strong>Liczba obiektów:</strong> {count}</p>
    </div>
    );
};

export default Legend;
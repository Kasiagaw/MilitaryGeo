import { MapContainer, TileLayer, useMap } from "react-leaflet"; 
import { useEffect, useState } from "react"; 
import "leaflet/dist/leaflet.css"; 
import "./App.css"; 

// Importy Twoich komponentów
import MilitaryOSMLayer from "./MilitaryLayer"; 
import Legend from "./Legend"; 
import StylePanel from "./StylePanel";

// Pomocniczy komponent do ustawiania widoku
function SetView({ center, zoom }: { center: [number, number]; zoom: number }) { 
  const map = useMap(); 
  useEffect(() => { 
    map.setView(center, zoom); 
  }, [map, center, zoom]); 
  return null; 
} 

export default function App() { 
  const center: [number, number] = [52.069167, 19.480556]; 
  
  // Zadanie 2: Stan stylu
  const [styleConfig, setStyleConfig] = useState({ 
    color: "#ff0000", 
    weight: 3, 
    opacity: 0.5 
  });

  // Zadanie 3: Stan "Pokaż wszystko"
  const [showAll, setShowAll] = useState(false);
  
  // Zadanie 1: Stan wybranego typu
  const [selectedType, setSelectedType] = useState<string | null>("barracks");

  return ( 
    <div className="app-wrapper">
      <MapContainer 
        center={center} 
        zoom={7} 
        style={{ height: "100vh", width: "100vw" }}
      > 
        <SetView center={center} zoom={7} /> 
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" /> 
        
        {/* Przekazujemy dane do warstwy głównej */}
        <MilitaryOSMLayer 
          selectedType={selectedType as any} 
          showAll={showAll} 
          styleConfig={styleConfig as any} 
        /> 
      </MapContainer> 

      {/* Zadanie 1: Legenda */}
      <Legend selectedType={selectedType} data={[]} />

      {/* Zadanie 2: Panel stylu */}
      <StylePanel styleConfig={styleConfig} setStyleConfig={setStyleConfig as any} />

      {/* Zadanie 3: Przycisk sterujący */}
      <div className="top-button-container">
        <button 
          className={showAll ? "active" : ""} 
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Widok: Pojedyncza warstwa" : "Widok: Wszystkie warstwy"}
        </button>
      </div>
    </div>
  );
}
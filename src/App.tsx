import { MapContainer, TileLayer, useMap } from "react-leaflet"; 
import { useEffect, useState } from "react"; 
import "leaflet/dist/leaflet.css"; 
import "./App.css"; 

import MilitaryOSMLayer from "./MilitaryLayer"; 
import Legend from "./Legend"; 
import StylePanel from "./StylePanel";

// Tworzymy komponent SetView. 
// Komponenty w React to funkcje, które zwracają fragment UI (lub wykonują logikę). 
// Tutaj SetView nie zwraca żadnego widocznego elementu, ale zmienia widok mapy. 
function SetView({ center, zoom }: { center: [number, number]; zoom: number }) { 
  // useMap daje nam dostęp do obiektu mapy (instancji Leaflet). 
  const map = useMap(); 
 
  // useEffect uruchomi się za każdym razem, gdy zmieni się center lub zoom. 
  // Dzięki temu mapa będzie przesuwana/skalowana do nowych wartości. 
  useEffect(() => { 
    // setView ustawia środek mapy (center) i poziom powiększenia (zoom). 
    map.setView(center, zoom); 
  }, [map, center, zoom]); 
  // <- lista zależności: jeśli zmieni się map, center lub zoom, efekt się uruchomi ponownie. 
 
  // Ten komponent nie musi nic renderować (nie pokazuje żadnego HTML). 
  // Zwracamy null, czyli "nic". 
  return null; 
} 
 
// Tworzymy główny komponent aplikacji – App. 
// W React każdy komponent może być "domyślnym eksportem" pliku. 
// Dzięki temu możemy go używać w innych miejscach projektu. 
export default function App() { 
  // Definiujemy współrzędne środka mapy. 
  // Typ [number, number] oznacza tablicę dwóch liczb: [szerokość geograficzna, długość geograficzna]. 
  // Tutaj ustawiamy środek Polski. 
  const center: [number, number] = [52.069167, 19.480556]; 
 
  // Definiujemy poziom powiększenia mapy. 
  // Im większa liczba, tym większe przybliżenie. 
  const zoom = 7; 

  // --- STANY DLA ZADANIA DOMOWEGO ---
  const [styleConfig, setStyleConfig] = useState({ 
    color: "#ff0000", 
    weight: 3, 
    opacity: 0.5 
  });

  const [showAll, setShowAll] = useState(false);
  const [selectedType, setSelectedType] = useState<string | null>("barracks");
  const [objectCount, setObjectCount] = useState(0); // Liczba obiektów dla Legendy

  // Każdy komponent React musi zwracać JSX (czyli coś w rodzaju HTML w JS). 
  // JSX opisuje strukturę UI. 
  return ( 
    <div className="app-wrapper">
      {/* MapContainer to główny element mapy. */}
      {/* style={{ height: "100vh", width: "100vw" }} – ustawiamy mapę na pełny ekran. */}
      <MapContainer 
        center={center}
        zoom={zoom}
        style={{ height: "100vh", width: "100vw" }} 
      > 
        {/* Dodajemy nasz komponent SetView, który ustawi widok mapy na center i zoom */}
        <SetView center={center} zoom={zoom} /> 
 
        {/* TileLayer to warstwa kafelków mapy. */}
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        /> 
        
        <MilitaryOSMLayer 
          selectedType={selectedType}
          showAll={showAll} 
          styleConfig={styleConfig}
          onDataLoaded={(count: number) => setObjectCount(count)}
          onTypeChange={(type: string) => setSelectedType(type)}
        /> 
      </MapContainer> 

      {/* Zadanie 1: Legenda */}
      <Legend selectedType={showAll ? "Wszystkie" : selectedType} count={objectCount} />

      {/* Zadanie 2: Panel stylu */}
      <StylePanel styleConfig={styleConfig} setStyleConfig={setStyleConfig as any} />

      {/* Zadanie 3: Przycisk sterujący widokiem zbiorczym */}
      <div className="top-button-container">
      <button 
      className={showAll ? "all-layers-btn active" : "all-layers-btn"}
      onClick={() => {
      setShowAll(!showAll);
      if (!showAll) setSelectedType(null); }}
        >
          {showAll ? "Widok: Pojedynczy typ" : "Pokaż wszystkie warstwy"}
        </button>
      </div>
    </div>
  );
}
// ---- IMPORTY ---- 
// Dokumentacja React hooków: https://react.dev/reference/react 
import { useEffect, useState, useRef } from "react"; 
 
// Dokumentacja react-leaflet:  https://react-leaflet.js.org/docs/start-introduction 
import { GeoJSON, useMap } from "react-leaflet"; 
 
// Dokumentacja Axios: https://axios-http.com/docs/intro 
import axios from "axios"; 
 
// Dokumentacja osmtogeojson: https://github.com/tyrasd/osmtogeojson 

import osmtogeojson from "osmtogeojson"; 
 
import L from "leaflet";

// ---- TYPY ---- 
type MilitaryType = 
  | "barracks" 
  | "naval_base"
  | "airfield" 
  | "training_area" 
  | "danger_area" 
  | "bunkers";
// TODO: Dodaj więcej typów wojskowych i sprawdź, czy pojawią się na mapie: 
// airfield, training_area, range, primary, office, danger_area, shelter,bunker 
 
// TODO: Poczytaj o GeoJSON: https://geojson.org/ 
// Typ danych GeoJSON 
type GeoJSONData = GeoJSON.FeatureCollection; 
 

interface MilitaryProps {
  selectedType: MilitaryType | null;
  showAll: boolean;
  styleConfig: {
    color: string;
    weight: number;
    opacity: number;
  };
  data?: any; // Jeśli dane trzymasz w MilitaryLayer
}


// ---- LISTA TYPÓW ---- 
const MILITARY_TYPES: MilitaryType[] = [ 
  "barracks", 
  "naval_base",
  "airfield",
  "training_area",
  "danger_area",
  "bunkers" 
  // TODO: Dodaj brakujące typy 
]; 
 
// ---- ETYKIETY ---- 
const MILITARY_LABELS: Record<MilitaryType, string> = { 
  barracks: "Koszary", 
  naval_base: "Baza morska", 
  airfield: "Lotnisko wojskowe",
  training_area: "Poligon",
  danger_area: "Strefa niebezpieczna",
  bunkers: "Bunkier"
  // TODO: Dodaj tłumaczenia dla nowych typów 
}; 

export default function MilitaryOSMLayer({ selectedType, showAll, styleConfig }: MilitaryProps) { 
  const [militaryType, setMilitaryType] = useState<MilitaryType>("barracks"); 
  const [data, setData] = useState<GeoJSONData | null>(null); 
  const [loading, setLoading] = useState<boolean>(false); 
  const [error, setError] = useState<string | null>(null);
  const layerRef = useRef<L.GeoJSON>(null); 
  const map = useMap(); 

  const fetchData = async (type: MilitaryType | "all") => { 
    setLoading(true);
    setError(null);
    setData(null);
    const filterQuery = type === "all" 
      ? '["military"~"barracks|naval_base|airfield|training_area|danger_area|bunkers"]'
      : `["military"="${type}"]`;

    const query = ` 
      [out:json][timeout:60]; 
      area["ISO3166-1"="PL"]->.a; 
      ( 
        way${filterQuery}(area.a); 
        relation${filterQuery}(area.a); 
        node${filterQuery}(area.a);
      ); 
      out geom; 
    `;
 
// ---- KOMPONENT MilitaryOSMLayer ---- 
export default function MilitaryOSMLayer() { 
  // TODO: Zmień domyślny typ na bazę morską i sprawdź efekt 
  const [militaryType, setMilitaryType] = 
useState<MilitaryType>("barracks"); 
 
  // TODO: Dodaj typowanie dla danych (GeoJSONData | null) 
  const [data, setData] = useState<GeoJSONData | null>(null); 
 
  // TODO: Dodaj obsługę błędów w UI (np. komunikat "Nie udało się pobrać danych") 
  const [loading, setLoading] = useState<boolean>(false); 

  const [error, setError] = useState<string | null>(null);

  // TODO: Sprawdź w dokumentacji Leaflet co można zrobić z ref: https://leafletjs.com/reference.html#geojson 
  const layerRef = useRef<L.GeoJSON>(null); 
 
  const map = useMap(); 
 
  // ---- FUNKCJA POBIERANIA DANYCH ---- 
  const fetchData = async (type: MilitaryType) => { 
    // TODO Wyświetl loader 
    setLoading(true); // Wyświetlamy loader
    setError(null);
    setData(null); 
 
    // TODO: Zmień kraj z PL na DE (Niemcy) i sprawdź różnicę 
    const query = ` 
      [out:json][timeout:60]; 
      area["ISO3166-1"="PL"]->.a; 
      ( 
        way["military"="${type}"](area.a); 
        relation["military"="${type}"](area.a); 
        node["military"="${type}"](area.a);
      ); 
      out geom; 
    `; 
 
    const requestUrl = 
      "https://overpass.kumi.systems/api/interpreter?data=" + 
      encodeURIComponent(query); 
 
    try { 
       const res = await axios.get(requestUrl); //TODO Wykorzystaj axios w celu obsługi requestUrl 
 
      // TODO: Zbadaj strukturę danych res.data w konsoli 
      const geojson = osmtogeojson(res.data) as GeoJSONData; // Wykorzystaj bibliotekę osmtogeojson 

      setData(geojson); 

      // TODO setData(geojson); 
    } catch (e) { 
      console.error("Błąd Overpass:", e); 
      setError("Nie udało się pobrać danych dla: " + MILITARY_LABELS[type]);
      setData(null);
      // TODO: Dodaj setData(null) i komunikat błędu w UI 
    } finally { 
      setLoading(false);
      // TODO: Ukryj loader 
    } 
  }; 
 
  // ---- useEffect: pobieranie danych ---- 
  useEffect(() => { 
    fetchData(militaryType); 
  }, [militaryType]); 
 
  // ---- useEffect: dopasowanie widoku mapy ---- 
  useEffect(() => { 
    if (!data || !layerRef.current) return; 
 
    const bounds = layerRef.current.getBounds(); 
    if (bounds.isValid()) { 
      // TODO: Zmień animate: true na false i sprawdź różnicę 
      map.fitBounds(bounds, { animate: true, padding: [20, 20] }); 
    } 
  }, [data, map]); 
 
  // ---- RENDER ---- 
  return ( 
    <> 
      {/* ---- LOADER ---- */} 
      {loading && ( 
        <div 
          style={{ 
            position: "fixed", 
            top: 0, 
            left: 0, 
            width: "100vw", 
            height: "100vh", 
            background: "rgba(0,0,0,0.5)", 
            zIndex: 99999, 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            color: "white", 
            fontSize: "24px", 
            fontWeight: "bold", 
          }} 
        > 
          Ładowanie: {MILITARY_LABELS[militaryType]} 

        </div> 
      )} 
 
      {/* ---- PRZYCISKI ---- */} 
      <div 
        style={{ 
          position: "absolute", 
          top: "20px", 
          left: "50px", 
          zIndex: 9999, 
          background: "rgba(255,255,255,0.9)", 
          padding: "10px", 
          borderRadius: "8px", 
          boxShadow: "0 2px 6px rgba(0,0,0,0.25)", 
          width: "80vw" 
          // TODO Spraw aby ten panel nie zachodził na przyciski do zmiany skali 
        }} 
      > 
        <div style={{ fontWeight: "bold", marginBottom: "6px" }}> 
          Typ obiektu wojskowego: 
        </div> 
 
        {/* TODO: Dodaj tooltipy (podpowiedzi) do przycisków */} 
        {MILITARY_TYPES.map((type) => ( 
          <button 
            key={type} 
            title={`Pokaż wszystkie obiekty typu: ${MILITARY_LABELS[type]}`}
            onClick={() => setMilitaryType(type)} 
            style={{ 
              margin: "4px", 
              padding: "6px 10px", 
              borderRadius: "6px", 
              border: "1px solid #555", 
              background: type === militaryType ? "#c62828" : "#eee", 
              color: type === militaryType ? "#fff" : "#000", 
              cursor: "pointer", 
            }} 
          > 
            {MILITARY_LABELS[type] || type} 
          </button> 
        ))} 
        {error && <div style={{ color: "red", fontSize: "12px" }}>{error}</div>}
      </div> 
 
      {/* ---- WARSTWA GEOJSON ---- */} 
      {data && ( 
        <GeoJSON 
          key={militaryType} 
          data={data} 
          ref={layerRef} 
          //style={() => ({ 
          pathOptions={{
            // TODO: Zmień kolory i sprawdź efekt 
            color: "#1f42b7ff", 
            weight: 4, 
            opacity: 1, 
            fillColor: "#c116aaff", 
            fillOpacity: 0.35, 
          }} 
        /> 
      )} 
      {loading && <div style={{ position: "fixed", zIndex: 10000 }}>Ładowanie...</div>}
    </> 
  ); 
}


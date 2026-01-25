import { useEffect, useState, useRef } from "react"; 
import { GeoJSON, useMap } from "react-leaflet"; 
import axios from "axios"; 
import osmtogeojson from "osmtogeojson"; 
import L from "leaflet";

interface MilitaryProps {
  selectedType: string | null;
  showAll: boolean;
  styleConfig: {
    color: string;
    weight: number;
    opacity: number;
  };
}

export default function MilitaryOSMLayer({ selectedType, showAll, styleConfig }: MilitaryProps) {
  const [data, setData] = useState<any>(null);
  const layerRef = useRef<L.GeoJSON>(null);
  const map = useMap();

  // Tu Twoja funkcja fetchData... (zostaw ją tak jak masz)

  return (
    <>
      {data && (
        <GeoJSON 
          key={selectedType + JSON.stringify(styleConfig)}
          data={data}
          ref={layerRef}
          pathOptions={{
            color: styleConfig.color,
            weight: styleConfig.weight,
            fillOpacity: styleConfig.opacity
          }}
        />
      )}
    </>
  );
}
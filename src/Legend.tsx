import "./Legend.css";

interface LegendProps {
  selectedType: string | null;
  count: number;
}

export default function Legend({ selectedType, count }: LegendProps) {
  // Mapowanie technicznych nazw na ładne polskie nazwy
  const labels: Record<string, string> = {
    barracks: "Koszary",
    naval_base: "Baza morska",
    airfield: "Lotnisko wojskowe",
    training_area: "Poligon",
    danger_area: "Strefa niebezpieczna",
    bunkers: "Bunkier",
    Wszystkie: "Wszystkie warstwy"
  };

  const displayName = selectedType && labels[selectedType] ? labels[selectedType] : selectedType;

  return (
    <div className="legend-container" style={{ color: "#333" }}>
      <h4 style={{ margin: "0 0 10px 0", borderBottom: "1px solid #ddd" }}>Legenda</h4>
      <p>Wybrany typ: <strong>{displayName || "Nie wybrano"}</strong></p>
      <p>Liczba obiektów: <span style={{ color: '#c62828', fontWeight: 'bold' }}>{count}</span></p>
    </div>
  );
}
import "./Legend.css";

interface LegendProps {
  selectedType: string | null;
  data: any[];
}

export default function Legend({ selectedType, data }: LegendProps) {
  return (
    <div className="legend-container">
      <h4>Legenda</h4>
      <p>Typ: <strong>{selectedType || "Wszystkie"}</strong></p>
      <p>Obiektów: <strong>{data?.length || 0}</strong></p>
    </div>
  );
}
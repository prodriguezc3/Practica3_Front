"use client";

type BarraBusquedaProps = {
  setBusqueda: React.Dispatch<React.SetStateAction<string>>;
};

export default function BarraBusqueda({
  setBusqueda,
}: BarraBusquedaProps) {
  return (
    <input
      type="text"
      placeholder="Buscar producto"
      onChange={(e) => setBusqueda(e.target.value)}
    />
  );
}
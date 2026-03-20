type ContadorProps = {
  cantidad: number;
};

export default function Contador({ cantidad }: ContadorProps) {
  return <p>Resultados encontrados: {cantidad}</p>;
}
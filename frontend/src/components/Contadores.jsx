export default function Contadores({ resumen }) {
  if (!resumen) return null;
  return (
    <div className="contadores">
      <div className="contador"><strong>{resumen.total}</strong><span>Total</span></div>
      <div className="contador verde"><strong>{resumen.disponibles}</strong><span>Disponibles</span></div>
      <div className="contador rojo"><strong>{resumen.prestados}</strong><span>Prestados</span></div>
    </div>
  );
}

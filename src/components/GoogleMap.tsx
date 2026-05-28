export function GoogleMap() {
  // Coordenadas aproximadas para Santo André, SP
  const lat = -23.6666;
  const lng = -46.5322;

  return (
    <div className="w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 relative z-10">
      <iframe
        className="w-full h-[400px] border-0"
        loading="lazy"
        allowFullScreen
        src={`https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`}
        title="Localização Romão Contabilidade"
      ></iframe>
    </div>
  );
}
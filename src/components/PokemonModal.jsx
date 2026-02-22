import { useEffect, useState } from "react";

export default function PokemonModal({ url, onClose }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then(setData);
  }, [url]);

  if (!data) return null;

  // 🔹 Función para obtener cualquier stat
  const getStat = (name) =>
    data.stats.find((s) => s.stat.name === name)?.base_stat;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-80 text-center relative">

        <button
          className="absolute top-2 right-2"
          onClick={onClose}
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold capitalize mb-2">
          {data.name}
        </h2>

        <img
          src={data.sprites.front_default}
          className="mx-auto"
        />

        {/* Características básicas */}
        <p>📏 Altura: {data.height}</p>
        <p>⚖️ Peso: {data.weight}</p>

        {/* ⭐ Nuevas estadísticas */}
        <div className="mt-2 space-y-1 text-sm">
          <p>❤️ HP: {getStat("hp")}</p>
          <p>⚡ Velocidad: {getStat("speed")}</p>
        </div>

        {/* Tipos */}
        <div className="flex gap-2 justify-center mt-3">
          {data.types.map((t) => (
            <span
              key={t.type.name}
              className="bg-gray-200 px-2 rounded capitalize"
            >
              {t.type.name}
            </span>
          ))}
        </div>

      </div>
    </div>
  );
}
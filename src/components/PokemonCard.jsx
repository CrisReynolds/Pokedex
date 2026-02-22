import { useEffect, useState } from "react";

export default function PokemonCard({
  url,
  name,
  onClick,
  isFav,
  onFav,
}) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then(setData);
  }, [url]);

  if (!data) return null;

  return (
    <div className="bg-white rounded shadow p-3 text-center">
      <img
        src={data.sprites.front_default}
        className="mx-auto"
      />

      <h2 className="capitalize font-bold">{name}</h2>

      <div className="flex justify-center gap-2 mt-2">
        <button
          onClick={onClick}
          className="bg-blue-500 text-white px-2 rounded"
        >
          Ver
        </button>

        <button
          onClick={onFav}
          className="text-xl"
        >
          {isFav ? "⭐" : "☆"}
        </button>
      </div>
    </div>
  );
}
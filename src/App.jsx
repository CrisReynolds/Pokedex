import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard";
import PokemonModal from "./components/PokemonModal";

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [showFavs, setShowFavs] = useState(false);

  // Cargar favoritos
  const [favorites, setFavorites] = useState(() => {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    });

  // Guardar favoritos
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Obtener lista
  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=80")
      .then((res) => res.json())
      .then((data) => setPokemons(data.results));
  }, []);

  const toggleFavorite = (name) => {
    if (favorites.includes(name)) {
      setFavorites(favorites.filter((f) => f !== name));
    } else {
      setFavorites([...favorites, name]);
    }
  };

  const filtered = pokemons.filter((p) => {
    const match = p.name.includes(search.toLowerCase());
    if (showFavs) return match && favorites.includes(p.name);
    return match;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Pokedex con Favoritos ⭐
      </h1>

      <div className="flex gap-3 mb-6 justify-center">
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          className="border p-2 rounded w-64"
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={() => setShowFavs(!showFavs)}
          className="bg-yellow-400 px-3 rounded"
        >
          {showFavs ? "Mostrar todos" : "Solo favoritos"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <PokemonCard
            key={p.name}
            url={p.url}
            name={p.name}
            onClick={() => setSelected(p.url)}
            isFav={favorites.includes(p.name)}
            onFav={() => toggleFavorite(p.name)}
          />
        ))}
      </div>

      {selected && (
        <PokemonModal url={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
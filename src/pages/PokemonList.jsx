import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => {
        setPokemons(data.results);
      });
  }, []);

  return (
    <section style={styles.container}>
      <h2>Listado de Pokémon</h2>
      <div style={styles.grid}>
        {pokemons.map((pokemon, index) => (
          <Link
            to={`/pokemon/${index + 1}`}
            key={pokemon.name}
            style={styles.card}
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
              alt={pokemon.name}
            />
            <h3>{pokemon.name.toUpperCase()}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

const styles = {
  container: { textAlign: "center", padding: "20px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  card: {
    textDecoration: "none",
    color: "#333",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "10px",
    background: "#fff",
    transition: "transform 0.2s",
  },
};

export default PokemonList;

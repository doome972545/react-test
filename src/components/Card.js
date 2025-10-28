import { useContext } from "react";
import { AppContext } from "../context";
import "./Card.css";

const Card = ({ query }) => {
  const context = useContext(AppContext);
  return (
    <div className="container">
      {context.pokemons
        .filter((p) =>
          p.name.toLowerCase().includes(query.trim().toLowerCase())
        )
        .map((pokemon) => (
          <div key={pokemon.name} className="card">
            <h1>{pokemon.name}</h1>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <p>Height: {pokemon.height}</p>
            <p>Weight: {pokemon.weight}</p>
          </div>
        ))}
    </div>
  );
};

export default Card;

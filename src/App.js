import "./App.css";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "./context";
import { getPokemonList } from "./api/pokemonAPI";
import axios from "axios";
import Card from "./components/Card";

function App() {
  const context = useContext(AppContext);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let pokemonDetails = [];
    getPokemonList().then((data) => {
      pokemonDetails = data.results.map((item) => {
        return axios.get(item.url).then((response) => response.data);
      });
      Promise.all(pokemonDetails).then((values) => {
        const detail = values.map((item) => {
          return {
            name: item.name,
            height: item.height,
            weight: item.weight,
            sprites: item.sprites,
          };
        });
        context.SetPokemons(detail);
      });
    });
  }, [context]);

  return (
    <>
      <form className="form">
        <input
          type="text"
          name="pokemonName"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>
      <Card query={query} />
    </>
  );
}

export default App;

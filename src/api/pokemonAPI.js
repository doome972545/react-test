import axios from "axios";

const API_URL = "https://pokeapi.co/api/v2/pokemon?offset=0&limit=50";

async function getPokemonList() {
  try {
    const result = await axios.get(API_URL);
    return result.data;
  } catch (error) {
    return error;
  }
}

export { getPokemonList };

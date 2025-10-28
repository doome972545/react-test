import { createContext, useState } from "react";

const AppContext = createContext();

function AppContextProvider({ children }) {
  const [pokemons, SetPokemons] = useState([
    {
      name: "",
      height: 0,
      weight: 0,
      sprites: [],
    },
  ]);
  return (
    <AppContext.Provider value={{ pokemons, SetPokemons }}>
      {children}
    </AppContext.Provider>
  );
}

export { AppContext, AppContextProvider };

export default AppContextProvider;

import { useContext, useReducer, createContext } from "react";
import storeReducer, { initialStore } from "../store";
import * as api from "../services/swapi";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [store, dispatch] = useReducer(storeReducer, initialStore());

  const actions = {
    loadData: async () => {
      try {
        const people = await api.getPeople();
        const planets = await api.getPlanets();
        const vehicles = await api.getVehicles();

        dispatch({ type: "set_people", payload: people });
        dispatch({ type: "set_planets", payload: planets });
        dispatch({ type: "set_vehicles", payload: vehicles });
      } catch (error) {
        console.error(error);
      }
    },

    addFavorite: (name) => {
      dispatch({ type: "add_favorite", payload: name });
    },

    removeFavorite: (name) => {
      dispatch({ type: "remove_favorite", payload: name });
    }
  };

  return (
    <StoreContext.Provider value={{ store, actions }}>
      {children}
    </StoreContext.Provider>
  );
}

export default function useGlobalReducer() {
  return useContext(StoreContext);
}
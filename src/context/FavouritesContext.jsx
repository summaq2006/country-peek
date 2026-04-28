import { createContext, useReducer, useEffect } from "react";

export const FavouritesContext = createContext();

const initialState = JSON.parse(localStorage.getItem("favourites")) || [];

function reducer(state, action) {
  switch (action.type) {
    case "ADD_FAVOURITE":
      return [...state, action.payload];

    case "REMOVE_FAVOURITE":
      return state.filter((c) => c.cca3 !== action.payload);

    default:
      return state;
  }
}

export function FavouritesProvider({ children }) {
  const [favourites, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  return (
    <FavouritesContext.Provider value={{ favourites, dispatch }}>
      {children}
    </FavouritesContext.Provider>
  );
}
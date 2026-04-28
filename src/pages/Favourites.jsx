import { useContext } from "react";
import { FavouritesContext } from "../context/FavouritesContext";
import CountryCard from "../components/CountryCard";

function Favourites() {
  const { favourites } = useContext(FavouritesContext);

  if (favourites.length === 0) {
    return <p>No favourites added yet.</p>;
  }

  return (
    <div className="grid">
      {favourites.map((country) => (
        <CountryCard key={country.cca3} country={country} />
      ))}
    </div>
  );
}

export default Favourites;
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FavouritesContext } from "../context/FavouritesContext";

function CountryCard({ country }) {
  const navigate = useNavigate();
  const { favourites, dispatch } = useContext(FavouritesContext);

  const isFav = favourites.some((c) => c.cca3 === country.cca3);

  const toggleFavourite = (e) => {
    e.stopPropagation(); // IMPORTANT

    if (isFav) {
      dispatch({ type: "REMOVE_FAVOURITE", payload: country.cca3 });
    } else {
      dispatch({ type: "ADD_FAVOURITE", payload: country });
    }
  };

  return (
    <div
      className="card"
      onClick={() => navigate(`/country/${country.cca3}`)}
    >
      <img
        src={country.flags?.png}
        alt={`Flag of ${country.name?.common}`}
      />

      <h3>{country.name?.common}</h3>

      <p>Population: {country.population?.toLocaleString()}</p>
      <p>Region: {country.region}</p>
      <p>Capital: {country.capital?.[0] ?? "N/A"}</p>

      {/* Favourite Button */}
      <button onClick={toggleFavourite}>
        {isFav ? "Remove" : "Save"}
      </button>
    </div>
  );
}

export default CountryCard;
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import useCountry from "../hooks/useCountry";
import { FavouritesContext } from "../context/FavouritesContext";

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { country, loading, error } = useCountry(code);
  const { favourites, dispatch } = useContext(FavouritesContext);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!country) return null;

  // ✅ check if already favourite
  const isFav = favourites.some((c) => c.cca3 === country.cca3);

  // ✅ toggle function
  const toggleFavourite = () => {
    if (isFav) {
      dispatch({ type: "REMOVE_FAVOURITE", payload: country.cca3 });
    } else {
      dispatch({ type: "ADD_FAVOURITE", payload: country });
    }
  };

  return (
    <div className="country-page">
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      {/* ✅ Favourite Button */}
      <button onClick={toggleFavourite} style={{ marginLeft: "10px" }}>
        {isFav ? "Remove from Favourites" : "Add to Favourites"}
      </button>

      <img src={country.flags?.png} alt={country.name?.common} />

      <h1>{country.name?.common}</h1>
      <h3>{country.name?.official}</h3>

      <p>Population: {country.population?.toLocaleString()}</p>
      <p>Region: {country.region}</p>
      <p>Subregion: {country.subregion}</p>
      <p>Capital: {country.capital?.[0] ?? "N/A"}</p>

      <p>
        Languages:{" "}
        {country.languages
          ? Object.values(country.languages).join(", ")
          : "N/A"}
      </p>

      <p>
        Currencies:{" "}
        {country.currencies
          ? Object.values(country.currencies)
              .map((c) => c.name)
              .join(", ")
          : "N/A"}
      </p>

      <p>
        Borders: {country.borders?.join(", ") ?? "None"}
      </p>
    </div>
  );
}

export default CountryPage;
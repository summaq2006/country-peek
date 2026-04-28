import { useParams, useNavigate } from "react-router-dom";
import useCountry from "../hooks/useCountry";


function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { country, loading, error } = useCountry(code);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!country) return null;
  if (!country) return <p>Country not found.</p>;

  return (
    <div className="country-page">
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <img
        src={country.flags?.png}
        alt={`Flag of ${country.name?.common}`}
      />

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
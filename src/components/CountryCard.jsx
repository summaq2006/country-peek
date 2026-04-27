import { useNavigate } from "react-router-dom";

function CountryCard({ country }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() => navigate(`/country/${country.cca3}`)}
      style={{ cursor: "pointer" }}
    >
      <img src={country.flags?.png} alt={country.name?.common} />

      <h3>{country.name?.common}</h3>

      <p>Population: {country.population?.toLocaleString()}</p>
      <p>Region: {country.region}</p>
      <p>Capital: {country.capital?.[0] ?? "N/A"}</p>
    </div>
  );
}

export default CountryCard;
function CountryCard({ country }) {
  return (
    <div className="card">
      <img src={country.flags?.png} alt={country.name?.common} />

      <h3>{country.name?.common}</h3>

      <p>
        Population: {country.population?.toLocaleString()}
      </p>

      <p>Region: {country.region}</p>

      <p>Capital: {country.capital?.[0] ?? "N/A"}</p>
    </div>
  );
}

export default CountryCard;
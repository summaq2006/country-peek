import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";
import FilterBar from "../components/FilterBar";


function Home() {
  const [search, setSearch] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    if (!search.trim()) {
      setCountries([]);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      setError("");

      fetch(`https://restcountries.com/v3.1/name/${search}`)
        .then((res) => {
          if (!res.ok) throw new Error("No countries found");
          return res.json();
        })
        .then((data) => {
          setCountries(data);
        })
        .catch(() => {
          setError("No countries found");
          setCountries([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 400); // debounce delay

    return () => clearTimeout(timer); // cleanup
  }, [search]);

    const filteredCountries = countries
    .filter((c) => !region || c.region === region)
    .sort((a, b) => {
      if (sort === "name") {
        return a.name.common.localeCompare(b.name.common);
      }
      if (sort === "population") {
        return b.population - a.population;
      }
      return 0;
    });

  return (
    <div className="home-container">
      <h1>Home</h1>

      <input
        type="text"
        placeholder="Search countries..."
        aria-label="Search countries"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <FilterBar
      region={region}
      setRegion={setRegion}
      sort={sort}
      setSort={setSort}
      />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && filteredCountries.length === 0 && (
        <p>No countries found.</p>
      )}

      <div className="grid">
        {filteredCountries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;
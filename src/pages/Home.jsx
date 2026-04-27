import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";

function Home() {
  const [search, setSearch] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!search) {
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

  return (
    <div className="home-container">
      <h1>Home</h1>

      <input
        type="text"
        placeholder="Search countries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="grid">
        {countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;
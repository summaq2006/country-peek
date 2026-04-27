import { useState } from "react";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <div className="home-container">
      <h1>Home</h1>
      <input
        type="text"
        placeholder="Search countries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Searching: {search}</p>
    </div>
  );
}

export default Home;
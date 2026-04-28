import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav>
      <h2>CountryPeek</h2>

      <div>
        <Link to="/">Home</Link>
        <span style={{ margin: "0 10px" }}></span>
        <Link to="/favourites">Favourites</Link>

        {/* Theme Toggle Button */}
        <button onClick={toggleTheme} style={{ marginLeft: "20px" }} aria-label="Toggle theme">
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Header;
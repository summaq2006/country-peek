import { Link } from "react-router-dom";

function Header() {
  return (
    <nav>
      <h2>CountryPeek</h2>

        <div>
          <Link to="/">Home</Link>
          <span style={{ margin: "0 10px" }}></span>
          <Link to="/favourites">Favourites</Link>
        </div>
    </nav>
  );
}

export default Header;
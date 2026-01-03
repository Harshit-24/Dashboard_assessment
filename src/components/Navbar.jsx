import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectFavorites } from "../features/favorites/favoritesSlice";

function Navbar() {
  const favorites = useSelector(selectFavorites);

  return (
    <nav
      className="flex items-center justify-between px-6 py-4 bg-gray-800 text-white"
      aria-label="Main navigation"
    >
      <Link to="/" className="text-lg font-bold">
        Product Dashboard
      </Link>

      <div className="flex gap-6">
        <Link to="/" aria-label="Go to home page">
          Home
        </Link>

        <Link to="/favorites" aria-label="View favorite products">
          Favorites ({favorites.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

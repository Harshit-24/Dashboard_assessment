import { useDispatch, useSelector } from "react-redux";
import { removeFavorite } from "./favoritesSlice";

function FavoritesPage() {
  const favorites = useSelector((state) => state.favorites);
  const dispatch = useDispatch();

  if (favorites.length === 0) {
    return <p className="p-4">No favorites added.</p>;
  }

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {favorites.map((item) => (
        <div key={item.id} className="border p-4 rounded">
          <img
            src={item.image}
            alt={item.title}
            className="h-32 mx-auto object-contain"
          />
          <h3 className="text-sm font-semibold mt-2">{item.title}</h3>
          <button
            onClick={() => dispatch(removeFavorite(item.id))}
            className="mt-2 text-red-600 text-sm"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default FavoritesPage;

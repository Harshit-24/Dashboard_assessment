import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite } from "../features/favorites/favoritesSlice";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const alreadyFav = favorites.some((item) => item.id === product.id);

  const handleAddFavorite = () => {
    if (alreadyFav) {
      toast.info("Already added to favorites");
    } else {
      dispatch(addFavorite(product));
      toast.success("Added to favorites ❤️");
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <img src={product.image} alt={product.title} className="h-60 mx-auto" />
      <h1 className="text-xl font-bold mt-4">{product.title}</h1>
      <p className="mt-2">{product.description}</p>
      <p className="font-bold mt-2">${product.price}</p>

      <button
        onClick={handleAddFavorite}
        className={`mt-4 px-4 py-2 rounded text-white ${
          alreadyFav ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600"
        }`}
        disabled={alreadyFav}
      >
        {alreadyFav ? "Already in Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default ProductDetail;

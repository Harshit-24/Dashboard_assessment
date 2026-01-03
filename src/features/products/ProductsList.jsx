import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  selectAllProducts,
  selectProductsStatus,
  selectSearch,
  selectCategory,
  selectSort,
} from "./productsSlice";
import ProductCard from "./ProductCard";
import SearchBar from "../../components/SearchBar";
import FilterSort from "../../components/FilterSort";

function ProductsList() {
  const dispatch = useDispatch();

  const products = useSelector(selectAllProducts);
  const status = useSelector(selectProductsStatus);
  const search = useSelector(selectSearch);
  const category = useSelector(selectCategory);
  const sort = useSelector(selectSort);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const filteredProducts = products
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => category === "all" || p.category === category)
    .sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));

  if (status === "loading") {
    return (
      <p className="text-center" aria-live="polite">
        Loading products…
      </p>
    );
  }

  return (
    <div className="p-4">
      <SearchBar />
      <FilterSort />

      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4"
        role="list"
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductsList;

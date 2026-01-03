import { useDispatch } from "react-redux";
import { setCategory, setSort } from "../features/products/productsSlice";

function FilterSort() {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-2 mt-2">
      <select
        aria-label="Filter products by category"
        onChange={(e) => dispatch(setCategory(e.target.value))}
        className="border p-2"
      >
        <option value="all">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
      </select>

      <select
        aria-label="Sort products by price"
        onChange={(e) => dispatch(setSort(e.target.value))}
        className="border p-2"
      >
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  );
}

export default FilterSort;

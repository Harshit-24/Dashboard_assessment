import { useDispatch } from "react-redux";
import { setSearch } from "../features/products/productsSlice";
import { useEffect, useState } from "react";

function SearchBar() {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(value));
    }, 500);

    return () => clearTimeout(timer);
  }, [value, dispatch]);

  return (
    <input
      type="text"
      aria-label="Search products by title"
      placeholder="Search products…"
      className="border p-2 w-full"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

export default SearchBar;

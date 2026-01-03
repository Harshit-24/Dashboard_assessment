import favoritesReducer, {
  addFavorite,
  removeFavorite,
} from "./favoritesSlice";

describe("favoritesSlice", () => {
  const product = {
    id: 1,
    title: "Test Product",
  };

  test("should return initial state", () => {
    expect(favoritesReducer(undefined, { type: undefined })).toEqual([]);
  });

  test("should add product to favorites", () => {
    const state = favoritesReducer([], addFavorite(product));
    expect(state.length).toBe(1);
    expect(state[0].id).toBe(1);
  });

  test("should not add duplicate product", () => {
    const state = favoritesReducer([product], addFavorite(product));
    expect(state.length).toBe(1);
  });

  test("should remove product from favorites", () => {
    const state = favoritesReducer([product], removeFavorite(1));
    expect(state.length).toBe(0);
  });
});

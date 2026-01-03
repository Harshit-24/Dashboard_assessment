import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../app/store";
import App from "../App";

test("user can search products and see results", async () => {
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  // Wait for search input to appear
  const searchInput = await screen.findByLabelText(/search products by title/i);

  // Type in search box
  fireEvent.change(searchInput, {
    target: { value: "shirt" },
  });

  // Verify filtered results appear
  await waitFor(() => {
    const results = screen.getAllByText(/view details/i);
    expect(results.length).toBeGreaterThan(0);
  });
});

import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import ProductCard from "./ProductCard";

const product = {
  id: 1,
  title: "Test Product",
  price: 99,
  image: "test.jpg",
};

test("renders product card correctly", () => {
  render(
    <BrowserRouter>
      <ProductCard product={product} />
    </BrowserRouter>
  );

  expect(screen.getByText("Test Product")).toBeInTheDocument();
  expect(screen.getByText("$99")).toBeInTheDocument();
  expect(screen.getByText(/view details/i)).toBeInTheDocument();
});

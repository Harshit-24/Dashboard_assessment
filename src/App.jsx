import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductsList from "./features/products/ProductsList";
import ProductDetail from "./pages/ProductDetail";
import FavoritesPage from "./features/favorites/FavoritesPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductsList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/favorites" element={<FavoritesPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

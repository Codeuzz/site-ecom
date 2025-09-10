import ProductsPage from "./pages/Products/Products.tsx";
import { Route, Routes } from "react-router-dom";
import "./App.scss";
import NotFound from "./pages/NotFound/NotFound.tsx";

function App() {
  return (
    <Routes>
      <Route path="/Shopy/products" element={<ProductsPage />}></Route>
      <Route path="/*" element={<NotFound />}></Route>
    </Routes>
  );
}

export default App;

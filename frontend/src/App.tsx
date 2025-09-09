import ProductsPage from "./pages/Products.tsx";
import { Route, Routes } from "react-router-dom";
import "./App.scss";

function App() {
  return (
    <Routes>
      <Route path="/Shopy/products" element={<ProductsPage />}></Route>
    </Routes>
  );
}

export default App;

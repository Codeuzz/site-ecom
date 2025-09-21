import ProductsPage from "./pages/Products/Products.tsx";
import { Route, Routes } from "react-router-dom";
import "./App.scss";
import NotFound from "./pages/NotFound/NotFound.tsx";
import LoginPage from "./pages/Login/Login.tsx";
import RegisterPage from "./pages/Register/Register.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import AccountPage from "./pages/Account/Account.tsx";
import StoreManagementPage from "./pages/StoreManagement/StoreManagement.tsx";

function App() {
  return (
    <Routes>
      <Route
        path="/account"
        element={
          <ProtectedRoute>
            <AccountPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/register"
        element={
          <ProtectedRoute>
            <RegisterPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/store-management"
        element={
          <ProtectedRoute>
            <StoreManagementPage />
          </ProtectedRoute>
        }
      />
      <Route path="/sign-in" element={<LoginPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

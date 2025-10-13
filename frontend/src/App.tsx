import { Route, Routes } from "react-router-dom";
import "./App.scss";
import NotFound from "./pages/NotFound/NotFound.tsx";
import LoginPage from "./pages/Login/Login.tsx";
import RegisterPage from "./pages/Register/Register.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import AccountPage from "./pages/Account/Account.tsx";
import StoreManagementPage from "./pages/StoreManagement/StoreManagement.tsx";
import Store from "@pages/Store/Store.tsx";
import ProductPage from "./pages/Product/Product.tsx";
import OrderManagementPage from "./pages/StoreManagement/OrderManagement.tsx";
import OrderDetails from "./pages/OrderDetails.tsx";
import CheckoutPage from "./pages/Checkout.tsx";
import HomePage from "./pages/Home.tsx";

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
        path="/dashboard/store-management"
        element={
          <ProtectedRoute>
            <StoreManagementPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/order-management"
        element={
          <ProtectedRoute>
            <OrderManagementPage />
          </ProtectedRoute>
        }
      />
      <Route path="/orders/view/:guestKey" element={<OrderDetails />} />
      <Route path="/sign-in" element={<LoginPage />} />
      <Route path="/store/:categoryName" element={<Store />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

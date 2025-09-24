import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./tailwind.css";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import Navbar from "./components/Navbar/Navbar.tsx";
import PhoneNav from "./components/Navbar/PhoneNav.tsx";
import Banner from "./components/Banner.tsx";
import { CategoryProvider } from "./context/CategoryContext.tsx";
import { ProductsProvider } from "./context/ProductsContext.tsx";
import { CartProvider } from "./context/CartContext.tsx";
import Footer from "./components/Footer.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <CategoryProvider>
        <ProductsProvider>
          <CartProvider>
            <QueryClientProvider client={queryClient}>
              <Banner
                link="/products"
                text="Get unlimited access to all products"
              />
              <div className="block lg:hidden">
                <PhoneNav />
              </div>
              <div className="hidden lg:block">
                <Navbar />
              </div>
              <App />
              <Footer />
            </QueryClientProvider>
          </CartProvider>
        </ProductsProvider>
      </CategoryProvider>
    </BrowserRouter>
  </StrictMode>
);

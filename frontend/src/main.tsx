import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./tailwind.css";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { CategoryProvider } from "./context/CategoryContext.tsx";
import { ProductsProvider } from "./context/ProductsContext.tsx";
import { CartProvider } from "./context/CartContext.tsx";
import Layout from "./Layout.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <CategoryProvider>
        <ProductsProvider>
          <CartProvider>
            <QueryClientProvider client={queryClient}>
              <Layout>
                <App />
              </Layout>
            </QueryClientProvider>
          </CartProvider>
        </ProductsProvider>
      </CategoryProvider>
    </BrowserRouter>
  </StrictMode>
);

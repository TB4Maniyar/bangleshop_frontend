import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import CartProvider from "./context/CartContext";
import ThemeProvider from "./context/ThemeContext";
import AuthProvider from "./context/AuthContext";
import ErrorBoundary from "./components/common/ErrorBoundary";
import {
  HelmetProvider,
} from "react-helmet-async";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ErrorBoundary>

  <HelmetProvider>

    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>

  </HelmetProvider>

</ErrorBoundary>
);


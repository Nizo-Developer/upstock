import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./router.jsx";
import HistoryProvider from "./contexts/HistoryContext.jsx";
import ProductProvider from "./contexts/ProductContext.jsx";

createRoot(document.getElementById("root")).render(
  <ProductProvider>
    <HistoryProvider>
      <RouterProvider router={router}></RouterProvider>
    </HistoryProvider>
  </ProductProvider>,
);

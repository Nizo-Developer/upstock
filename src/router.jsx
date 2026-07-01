import { createBrowserRouter } from "react-router-dom";
import Stock from "./pages/Stock";
import MainLayout from "./layouts/MainLayout";
import History from "./pages/History";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Stock />
      },
      {
        path: "history",
        element: <History />
      }
    ]
  }
]);

export default router;

import LoginPage from "@/pages/Login/LoginPage";
import RoundPage from "@/pages/Round/RoundPage";
import RoundsListPage from "@/pages/RoundsList/RoundsListPage";
import { createBrowserRouter } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RoundsListPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/rounds/:id",
    element: (
      <ProtectedRoute>
        <RoundPage />
      </ProtectedRoute>
    ),
  },
]);

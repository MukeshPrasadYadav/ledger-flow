
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "../../features/auth/pages/LoginPage";


import RegisterPage from "../../features/auth/pages/RegisterPage";



import ProtectedRoute from "./ProtectedRoute";
import AppLayout from "../../components/layout/AppLayout";
import DashboardPage from "../../features/home/DashboardPage";

const AppRouter = () => {

  // Temporary authentication state.
  // Replace with AuthContext when authentication is implemented.
  const isAuthenticated = true;

  return (
    <BrowserRouter>
      <Routes>

        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route element={<AppLayout />}>

            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/ledger" element={<DashboardPage />} />
            <Route path="/holds" element={<DashboardPage />} />
            <Route path="/outbox" element={<DashboardPage />} />
            <Route path="/compliance" element={<DashboardPage />} />
            <Route path="/settings" element={<DashboardPage />} />

          </Route>
        </Route>

        {/* Default route */}
        <Route
          path="/"
          element={
            <Navigate
              to={isAuthenticated ? "/dashboard" : "/login"}
              replace
            />
          }
        />

        {/* 404 route */}
        <Route
          path="*"
          element={<div className="p-10 text-center">404 - Page Not Found</div>}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;

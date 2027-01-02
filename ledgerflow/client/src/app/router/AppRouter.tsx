
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "../../fetures/auth/pages/LoginPage";


import RegisterPage from "../../fetures/auth/pages/RegisterPage";



import ProtectedRoute from "./ProtectedRoute";
import AppLayout from "../../components/layout/AppLayout";
import DashboardPage from "../../fetures/home/DashboardPage";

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

            {/* <Route path="/accounts" element={<AccountsPage />} />

            <Route path="/transactions" element={<TransactionsPage />} />

            <Route path="/ledger" element={<LedgerPage />} /> */}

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

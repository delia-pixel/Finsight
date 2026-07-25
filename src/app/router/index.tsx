import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import AccountPage from "@/features/accounts/pages/AccountPage";
import TransactionPage from "@/features/transactions/pages/TransactionPage";
import ProtectedRoute from "./protectedRoute";
import AuthLayout from "../layouts/AuthLayout";
import LoginPage from "@/features/auth/pages/LoginPage";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Private routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/accounts" element={<AccountPage />} />
            <Route path="/transactions" element={<TransactionPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;

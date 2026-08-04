import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";

// Layouts
import { PublicLayout } from "./components/layout/PublicLayout";
import { AdminLayout } from "./components/layout/AdminLayout";
import { ProtectedRoute } from "./components/common/ProtectedRoute";

// Public Pages
import { HomePage } from "./pages/public/HomePage";
import { ProductsPage } from "./pages/public/ProductsPage";
import { ProductDetailsPage } from "./pages/public/ProductDetailsPage";
import { AboutPage } from "./pages/public/AboutPage";
import { ContactPage } from "./pages/public/ContactPage";
import { NotFoundPage } from "./pages/public/NotFoundPage";

// Admin Pages
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { ProductManagementPage } from "./pages/admin/ProductManagementPage";
import { CategoryManagementPage } from "./pages/admin/CategoryManagementPage";
import { PricingConfigurationPage } from "./pages/admin/PricingConfigurationPage";
import { ShopInformationPage } from "./pages/admin/ShopInformationPage";
import { AdminManagementPage } from "./pages/admin/AdminManagementPage";
import { ActivityLogsPage } from "./pages/admin/ActivityLogsPage";

// React Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes Wrapped in PublicLayout */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<HomePage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/:id" element={<ProductDetailsPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Admin Login (Standalone) */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Admin Routes Wrapped in AdminLayout */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboardPage />} />
                <Route path="products" element={<ProductManagementPage />} />
                <Route path="categories" element={<CategoryManagementPage />} />
                <Route path="pricing" element={<PricingConfigurationPage />} />
                <Route path="shop-info" element={<ShopInformationPage />} />
                <Route path="admins" element={<AdminManagementPage />} />
                <Route path="activity-logs" element={<ActivityLogsPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;

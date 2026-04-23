import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../../presentation/MainLayout";
import AuthPage from "../../presentation/pages/Auth/AuthPage";
import HomePage from "../../presentation/pages/Home/HomePage";
import ProtectedRoute from "../../presentation/components/protected/ProtectedRoute";
import UserProductsPage from "../../presentation/pages/Products/MyProducts/UserProductsPage";
import ManageProductPage from "../../presentation/pages/Products/ManageProduct/ManageProductPage";
import CartPage from "../../presentation/pages/Cart/CartPage";
import OrderPage from "../../presentation/pages/Order/OrderPage";
import CheckoutPage from "../../presentation/pages/Order/Checkout/CheckoutPage";
import CheckoutSuccess from "../../presentation/pages/Order/Checkout/CheckoutSuccess";
import DashboardPage from "../../presentation/pages/Dashboard/DashboardPage";
import ProductDetailScreen from "../../presentation/pages/Catalogo/ProductDetailScreen";
export default function AppRoutes() {
  return (
    <Routes>
      {/* Layout principal */}
      <Route element={<MainLayout />}>
        <Route path="/auth" element={<AuthPage />} />

        <Route path="/home" element={<HomePage />} />
         <Route path="/producto/:id" element={<ProductDetailScreen />} /> 
        <Route
          path="/my-products"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <UserProductsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-product/:id"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <ManageProductPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-product"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <ManageProductPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route path="/cart" element={<CartPage />} />

        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/my-orders/success" element={<CheckoutSuccess />} />

        <Route path="/my-orders" element={<OrderPage />} />
      </Route>

      {/* Redirects */}
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

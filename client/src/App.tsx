import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "./pages/Login";
import { CatalogPage } from "./pages/Catalog";
import { CartPage } from "./pages/Cart";
import { ReceiptPage } from "./pages/Receipt";
import { ReportPage } from "./pages/Report";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";

export const App: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/catalog"
        element={
          <ProtectedRoute>
            <CatalogPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/receipt/:id"
        element={
          <ProtectedRoute>
            <ReceiptPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/report"
        element={
          <ProtectedRoute roles={["admin"]}>
            <ReportPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/catalog" replace />} />
    </Routes>
  </BrowserRouter>
);

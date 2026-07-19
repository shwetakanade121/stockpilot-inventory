import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/login/login";
import Dashboard from "../pages/dashboard/dashboard";
import Products from "../pages/products/products";
import Categories from "../pages/categories/categories";
import Orders from "../pages/orders/orders";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
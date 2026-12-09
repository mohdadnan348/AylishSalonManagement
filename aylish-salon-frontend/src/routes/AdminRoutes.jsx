
import {
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import ManageOffers from "../pages/admin/Offers/ManageOffers";
import AdminLayout from "../layouts/AdminLayout";

// Admin pages
import Login from "../pages/admin/Login/Login";
import Dashboard from "../pages/admin/Dashboard/Dashboard";
import Appointments from "../pages/admin/Appointments/Appointments";
import ManagePackages from "../pages/admin/Packages/ManagePackages";
import ManageGallery from "../pages/admin/Gallery/ManageGallery";

// Protected Admin Routes
const ProtectedRoute = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};

const AdminRoutes = () => {
  return (
    <Routes>
      {/* DEFAULT ADMIN ROUTE */}
      <Route
        index
        element={<Navigate to="/admin/dashboard" replace />}
      />

      {/* PUBLIC LOGIN */}
      <Route path="login" element={<Login />} />

      {/* PROTECTED ADMIN ROUTES */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="offers" element={<ManageOffers />} />
          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          <Route
            path="appointments"
            element={<Appointments />}
          />

          <Route
            path="packages"
            element={<ManagePackages />}
          />

          <Route
            path="gallery"
            element={<ManageGallery />}
          />
        </Route>
      </Route>

      {/* INVALID ADMIN ROUTE */}
      <Route
        path="*"
        element={
          <Navigate to="/admin/dashboard" replace />
        }
      />
    </Routes>
  );
};

export default AdminRoutes;
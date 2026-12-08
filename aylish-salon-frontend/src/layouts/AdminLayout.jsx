import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import "./AdminLayout.css";

const AdminLayout = () => {
  const {loading,isAuthenticated} = useAuth();
  if (loading) return <p role="status">Loading session…</p>;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace/>;
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;

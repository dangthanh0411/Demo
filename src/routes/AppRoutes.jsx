// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import LoginPage from '../pages/Login/LoginPage';
import { useAuth } from '../auth/AuthContext';

// Bạn có thể tạo tạm mockup cho các trang khác nếu chưa code để không bị lỗi import
const PlaceholderPage = ({ name }) => <div className="p-4"><h3>{name} Page sedang thiết kế...</h3></div>;

const ProtectedRoute = ({ children }) => {
  const auth = useAuth();
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppRoutes = () => {
  const auth = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={
          auth.isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/login"
        element={auth.isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />

      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/semesters" element={<PlaceholderPage name="Semesters" />} />
        <Route path="/users" element={<PlaceholderPage name="Users" />} />
        <Route path="/groups" element={<PlaceholderPage name="Student Groups" />} />
        <Route path="/projects" element={<PlaceholderPage name="Projects" />} />
        <Route path="/tasks" element={<PlaceholderPage name="Tasks" />} />
        <Route path="/defense" element={<PlaceholderPage name="Defense Schedule" />} />
        <Route path="/evaluations" element={<PlaceholderPage name="Evaluations" />} />
        <Route path="/reports" element={<PlaceholderPage name="Reports" />} />
        <Route path="/settings" element={<PlaceholderPage name="Settings" />} />
        <Route path="/register" element={<PlaceholderPage name="Đăng ký" />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

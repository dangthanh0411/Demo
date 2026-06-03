// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardPage from '../pages/Dashboard/DashboardPage';
import LoginPage from '../pages/Login/LoginPage';
import SettingsPage from '../pages/Settings/SettingsPage';
import ProfilePage from '../pages/Profile/ProfilePage';
import RegisterPage from '../pages/Register/RegisterPage';
import { useAuth } from '../auth/AuthContext';

// Bạn có thể tạo tạm mockup cho các trang khác nếu chưa code để không bị lỗi import
const PlaceholderPage = ({ name }) => <div className="p-4"><h3>{name} Page sedang thiết kế...</h3></div>;

const ProtectedRoute = ({ children }) => {
  const auth = useAuth();
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (auth.user?.role !== 'Admin' && !auth.user?.profileComplete) {
    return <Navigate to="/profile" replace />;
  }
  return children;
};

const AppRoutes = () => {
  const auth = useAuth();
  const defaultRedirect = auth.isAuthenticated
    ? auth.user?.role !== 'Admin' && !auth.user?.profileComplete
      ? '/profile'
      : '/dashboard'
    : '/login';

  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={defaultRedirect} replace />}
      />
      <Route
        path="/login"
        element={
          auth.isAuthenticated ? (
            auth.user?.role !== 'Admin' && !auth.user?.profileComplete ? (
              <Navigate to="/profile" replace />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          ) : (
            <LoginPage />
          )
        }
      />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/profile"
        element={
          auth.isAuthenticated ? (
            auth.user?.role === 'Admin' || auth.user?.profileComplete ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <ProfilePage />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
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
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

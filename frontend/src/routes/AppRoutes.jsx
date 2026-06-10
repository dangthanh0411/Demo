// src/routes/AppRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import LoginPage from '../pages/Login/LoginPage';
import SettingsPage from '../pages/Settings/SettingsPage';
import ProfilePage from '../pages/Profile/ProfilePage';
import RegisterPage from '../pages/Register/RegisterPage';
import { useAuth } from '../auth/AuthContext';
import TeamManagement from '../pages/Dashboard/Student/TeamManagement';
import MentorRequests from '../pages/Dashboard/Student/MentorRequests';
import AIMatching from '../pages/Dashboard/Student/AIMatching';
import ProjectWorkspace from '../pages/Dashboard/Student/ProjectWorkspace';
import Milestones from '../pages/Dashboard/Student/Milestones';
import Submissions from '../pages/Dashboard/Student/Submissions'; // ◄ ĐÃ THÊM IMPORT SUBMISSIONS TẠI ĐÂY

// IMPORT CÁC DASHBOARD PHÂN THEO QUYỀN (ROLE)
import AdminDashboard from '../pages/Dashboard/Admin/DashboardPage';
import StudentDashboard from '../pages/Dashboard/Student/StudentDashboard';
import MentorDashboard from '../pages/Dashboard/Mentor/MentorDashboard';
import CommitteeDashboard from '../pages/Dashboard/Commitee/CommitteeDashboard';
import MentorClasses from '../pages/Dashboard/Mentor/MentorClasses';
import MentorClassDetail from '../pages/Dashboard/Mentor/MentorClassDetail';
import CommitteeFeedback from '../pages/Dashboard/Commitee/CommitteeFeedback';
import CommitteeGradingSchedule from '../pages/Dashboard/Commitee/CommitteeGradingSchedule';
import MentorIncomingRequests from '../pages/Dashboard/Mentor/MentorIncomingRequests';
import MentorReviewQueue from '../pages/Dashboard/Mentor/MentorReviewQueue';
import MentorProgressTracking from '../pages/Dashboard/Mentor/MentorProgressTracking';

// IMPORT TRANG MY COURSE CỦA STUDENT
import MyCourse from '../pages/Dashboard/Student/MyCourse';

// Component tạm thời hiển thị cho các chức năng đang phát triển
const PlaceholderPage = ({ name }) => (
  <div className="p-4">
    <h3 className="text-secondary">{name} Page đang trong quá trình thiết kế...</h3>
  </div>
);

// BỘ ĐIỀU HƯỚNG DASHBOARD DỰA TRÊN ROLE CỦA USER KHI ĐĂNG NHẬP
const DashboardResolver = () => {
  const auth = useAuth();
  const role = auth.user?.role;

  switch (role) {
    case 'Admin':
      return <AdminDashboard />;
    case 'Student':
      return <StudentDashboard />;
    case 'Mentor':
      return <MentorDashboard />;
    case 'Committee':
      return <CommitteeDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
};

const RoleRoute = ({ role, children }) => {
  const auth = useAuth();
  if (auth.user?.role !== role) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

// Component bảo vệ tuyến đường (Chỉ cho phép truy cập nếu đã login)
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
      {/* Route gốc / điều hướng linh hoạt */}
      <Route path="/" element={<Navigate to={defaultRedirect} replace />} />
      
      {/* Route Login */}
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
      
      {/* Route Register */}
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Route Profile */}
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

      {/* TẤT CẢ CÁC ROUTE BÊN TRONG ĐỀU ĐƯỢC BẢO VỆ VÀ THỪA HƯỞNG MAINLAYOUT */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        
        {/* Dashboard động: Tự nhận diện giao diện theo Role */}
        <Route path="/dashboard" element={<DashboardResolver />} />
        
        {/* CÁC ROUTE CHỨC NĂNG CỦA STUDENT */}
        <Route path="/my-courses" element={<MyCourse />} />
        <Route path="/my-course" element={<MyCourse />} />
        <Route path="/team-management" element={<TeamManagement />} /> 
        <Route path="/ai-matching" element={<AIMatching />} /> 
        <Route path="/mentor-requests" element={<MentorRequests />} /> 
        <Route path="/project-workspace" element={<ProjectWorkspace />} /> 
        <Route path="/milestones" element={<Milestones />} /> 
        
        {/* ĐÃ THAY THẾ PLACEHOLDER THÀNH COMPONENT THẬT Ở ĐÂY */}
        <Route path="/submissions" element={<Submissions />} />

        {/* MENTOR */}
        <Route path="/mentor/classes" element={<RoleRoute role="Mentor"><MentorClasses /></RoleRoute>} />
        <Route path="/mentor/classes/:classId" element={<RoleRoute role="Mentor"><MentorClassDetail /></RoleRoute>} />
        <Route path="/mentor/requests" element={<RoleRoute role="Mentor"><MentorIncomingRequests /></RoleRoute>} />
        <Route path="/mentor/review-queue" element={<RoleRoute role="Mentor"><MentorReviewQueue /></RoleRoute>} />
        <Route path="/mentor/progress" element={<RoleRoute role="Mentor"><MentorProgressTracking /></RoleRoute>} />

        {/* COMMITTEE */}
        <Route path="/committee/feedback" element={<RoleRoute role="Committee"><CommitteeFeedback /></RoleRoute>} />
        <Route path="/committee/grading-schedule" element={<RoleRoute role="Committee"><CommitteeGradingSchedule /></RoleRoute>} />

        {/* CÁC ROUTE KHÁC CHO ADMIN / HỆ THỐNG */}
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

      {/* Fallback route nếu đi sai đường dẫn sẽ tự đẩy về trang chủ */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
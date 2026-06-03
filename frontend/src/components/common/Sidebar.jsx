import { NavLink } from 'react-router-dom';
import { 
  FaThLarge, FaCalendarAlt, FaUserGraduate, FaUsers, 
  FaFolderOpen, FaTasks, FaClipboardCheck, FaChartBar, FaCog,
  FaGraduationCap, FaBrain, FaHandshake, FaBriefcase, FaFileAlt,
  FaUserPlus, FaClipboardList, FaCheckSquare, FaChartLine, FaBell,
  FaPlay // Import thêm icon Play cho nút Start Review của hội đồng
} from 'react-icons/fa';

// Import useAuth để nhận biết role tài khoản đang đăng nhập
import { useAuth } from '../../auth/AuthContext';

const Sidebar = () => {
  const auth = useAuth();
  const userRole = auth?.user?.role; // Lấy role hiện tại ('Student', 'Mentor', 'Committee', 'Admin'...)

  // 1. DANH SÁCH MENU CHO STUDENT (Khớp thiết kế image_da4a9f.png)
  const studentMenuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: FaThLarge },
    { path: '/my-courses', name: 'My Courses', icon: FaGraduationCap },
    { path: '/team-management', name: 'Team Management', icon: FaUsers },
    { path: '/ai-matching', name: 'AI Matching', icon: FaBrain },
    { path: '/mentor-requests', name: 'Mentor Requests', icon: FaHandshake },
    { path: '/project-workspace', name: 'Project Workspace', icon: FaBriefcase },
    { path: '/milestones', name: 'Milestones', icon: FaCalendarAlt },
    { path: '/submissions', name: 'Submissions', icon: FaFileAlt },
  ];

  // 2. DANH SÁCH MENU CHO MENTOR (Khớp 100% thiết kế hình image_d9ce7b.png)
  const mentorMenuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: FaThLarge },
    { path: '/mentor-requests', name: 'Mentor Requests', icon: FaUserPlus },
    { path: '/assigned-groups', name: 'Assigned Groups', icon: FaUsers },
    { path: '/review-queue', name: 'Review Queue', icon: FaClipboardList, badge: 3 },
    { path: '/milestone-reviews', name: 'Milestone Reviews', icon: FaCheckSquare },
    { path: '/progress-tracking', name: 'Progress Tracking', icon: FaChartLine },
    { path: '/notifications', name: 'Notifications', icon: FaBell },
    { path: '/reports', name: 'Reports', icon: FaChartBar },
  ];

  // 3. DANH SÁCH MENU CHO COMMITTEE (Khớp 100% hình thiết kế mẫu image_d961a1.png)
  const committeeMenuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: FaThLarge },
    { path: '/evaluation-board', name: 'Evaluation Board', icon: FaClipboardList },
    { path: '/final-evaluations', name: 'Final Evaluation List', icon: FaCheckSquare },
    { path: '/defense-schedule', name: 'Defense Schedule', icon: FaCalendarAlt },
    { path: '/project-archives', name: 'Project Archives', icon: FaFolderOpen },
    { path: '/published-results', name: 'Published Results', icon: FaClipboardCheck },
    { path: '/reports', name: 'Reports', icon: FaChartBar },
  ];

  // 4. DANH SÁCH MENU CHO ADMIN / STAFF (Bộ khung cũ hình image_d9c794.png)
  const adminMenuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: FaThLarge },
    { path: '/semesters', name: 'Semesters', icon: FaCalendarAlt },
    { path: '/users', name: 'Users', icon: FaUserGraduate },
    { path: '/groups', name: 'Student Groups', icon: FaUsers },
    { path: '/projects', name: 'Projects', icon: FaFolderOpen },
    { path: '/tasks', name: 'Tasks', icon: FaTasks },
    { path: '/defense', name: 'Defense Schedule', icon: FaClipboardCheck },
    { path: '/evaluations', name: 'Evaluations', icon: FaChartBar },
    { path: '/reports', name: 'Reports', icon: FaChartBar },
  ];

  // 5. KIỂM TRA ROLE ĐỂ CHỌN BỘ MENU PHÙ HỢP
  let menuItems = adminMenuItems; // Mặc định ban đầu là Admin
  if (userRole === 'Student') menuItems = studentMenuItems;
  if (userRole === 'Mentor') menuItems = mentorMenuItems;
  if (userRole === 'Committee') menuItems = committeeMenuItems; // Rẽ nhánh cho hội đồng chấm bài

  return (
    <div className="d-flex flex-column text-white p-3" style={{ width: '260px', backgroundColor: '#103d2b', minHeight: '100vh' }}>
      
      {/* Logo Header */}
      <div className="text-center my-4">
        <div className="bg-white bg-opacity-10 p-2.5 rounded-3 d-inline-block mb-2">
          <FaUserGraduate size={24} className="text-white" />
        </div>
        <h5 className="fw-bold m-0" style={{ letterSpacing: '-0.3px' }}>SmartTeam PIMS</h5>
        <small className="text-white-50 text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>
          Academic Excellence
        </small>
      </div>

      {/* NÚT START REVIEW ĐẶC THÙ: Chỉ hiển thị khi đăng nhập với quyền Committee (Hình image_d961a1.png) */}
      {userRole === 'Committee' && (
        <div className="mb-3 px-1">
          <button 
            className="btn btn-light w-100 py-2 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 border-0 shadow-sm transition-all"
            style={{ color: '#103d2b', fontSize: '0.82rem' }}
            onClick={() => alert('Bắt đầu chuỗi hội đồng đánh giá và chấm điểm dự án!')}
          >
            <FaPlay size={10} style={{ transform: 'translateY(-0.5px)' }} />
            <span>Start Review</span>
          </button>
        </div>
      )}

      {/* Danh sách các Menu điều hướng động */}
      <div className="nav flex-column flex-grow-1 gap-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `d-flex align-items-center justify-content-between px-3 py-2.5 rounded-3 text-decoration-none fw-medium transition-all ${
                isActive 
                  ? 'bg-white bg-opacity-25 text-white fw-bold' 
                  : 'text-white text-opacity-75'
              }`
            }
            style={{ fontSize: '0.85rem' }}
          >
            {/* Khối chứa Icon và Tên Menu */}
            <div className="d-flex align-items-center gap-3">
              <item.icon size={16} />
              <span>{item.name}</span>
            </div>

            {/* Nếu menu có cấu hình badge thông báo (như Review Queue của Mentor) */}
            {item.badge && (
              <span className="badge rounded-circle bg-danger d-flex align-items-center justify-content-center fw-bold" 
                    style={{ width: '16px', height: '16px', fontSize: '10px', padding: 0 }}>
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      {/* Menu Settings ở dưới đáy */}
      <div className="border-top border-white border-opacity-10 pt-3">
        <NavLink
          to="/settings"
          className={({ isActive }) => 
            `d-flex align-items-center gap-3 px-3 py-2.5 rounded-3 text-decoration-none fw-medium ${
              isActive ? 'bg-white bg-opacity-25 text-white' : 'text-white text-opacity-75'
            }`
          }
          style={{ fontSize: '0.85rem' }}
        >
          <FaCog size={16} />
          <span>Settings</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
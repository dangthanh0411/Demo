import { NavLink } from 'react-router-dom';
import { 
  FaThLarge, FaCalendarAlt, FaUserGraduate, FaUsers, 
  FaFolderOpen, FaTasks, FaClipboardCheck, FaChartBar, FaCog 
} from 'react-icons/fa';

const Sidebar = () => {
  // Thay vì dùng ROUTES.DASHBOARD, chúng ta điền trực tiếp chuỗi đường dẫn '/dashboard' vào đây
  const menuItems = [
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

  return (
    <div className="d-flex flex-column text-white p-3" style={{ width: '260px', backgroundColor: '#103d2b', minHeight: '100vh' }}>
      
      {/* Logo Header - Khớp màu xanh lục bảo đặc trưng trong thiết kế */}
      <div className="text-center my-4">
        <div className="bg-white bg-opacity-10 p-2.5 rounded-3 d-inline-block mb-2">
          <FaUserGraduate size={24} className="text-white" />
        </div>
        <h5 className="fw-bold m-0" style={{ letterSpacing: '-0.3px' }}>SmartTeam PIMS</h5>
        <small className="text-white-50 text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>
          Academic Excellence
        </small>
      </div>

      {/* Danh sách các Menu điều hướng */}
      <div className="nav flex-column flex-grow-1 gap-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `d-flex align-items-center gap-3 px-3 py-2.5 rounded-3 text-decoration-none fw-medium transition-all ${
                isActive 
                  ? 'bg-white bg-opacity-25 text-white fw-bold' 
                  : 'text-white text-opacity-75'
              }`
            }
            style={{ fontSize: '0.85rem' }}
          >
            <item.icon size={16} />
            <span>{item.name}</span>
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
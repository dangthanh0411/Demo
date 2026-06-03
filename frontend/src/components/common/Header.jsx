import { FaBell, FaSearch, FaSignOutAlt } from 'react-icons/fa';
import { Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const Header = () => {
  const navigate = useNavigate();
  const auth = useAuth();

  const handleLogout = () => {
    auth.logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar navbar-expand bg-white border-bottom px-4 py-2 sticky-top justify-content-between shadow-sm">
      {/* Search Bar y hệt hình */}
      <div style={{ width: '300px' }}>
        <InputGroup className="bg-light rounded-pill border-0 px-2 align-items-center">
          <FaSearch className="text-muted ms-2" size={14} />
          <Form.Control
            placeholder="Search..."
            className="bg-transparent border-0 shadow-none ps-2"
            style={{ fontSize: '0.9rem' }}
          />
        </InputGroup>
      </div>
      
      {/* User Info & Notification */}
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-link text-secondary p-2 position-relative rounded-circle bg-light">
          <FaBell size={16} />
          <span className="position-absolute top-1 start-75 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
        </button>
        
        <div className="d-flex align-items-center gap-2 border-start ps-3">
          <div className="text-end">
            <div className="fw-bold text-dark" style={{ fontSize: '0.85rem' }}>{auth.user?.username || 'Dr. Admin User'}</div>
            <small className="text-muted d-block" style={{ fontSize: '0.75rem', marginTop: '-2px' }}>
              {auth.user?.role ? `${auth.user.role} • FPT University` : 'FPT University'}
            </small>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
            alt="Avatar" 
            className="rounded-circle"
            style={{ width: '36px', height: '36px', objectFit: 'cover' }}
          />
        </div>

        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={handleLogout}
          style={{ minWidth: '120px' }}
        >
          <FaSignOutAlt className="me-2" />Đăng xuất
        </button>
      </div>
    </header>
  );
};

export default Header;
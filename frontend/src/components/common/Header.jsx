import { useState } from 'react';
import { FaBell, FaSearch, FaSignOutAlt } from 'react-icons/fa';
import { Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const getDisplayName = (user) => {
  if (!user) return 'User';
  if (user.fullName?.trim()) return user.fullName.trim();
  return user.username?.split('@')[0] || 'User';
};

const Header = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const [avatarError, setAvatarError] = useState(false);
  const displayName = getDisplayName(auth.user);
  const avatarInitial = displayName.charAt(0).toUpperCase();
  const hasAvatar = Boolean(auth.user?.avatarUrl) && !avatarError;

  const handleLogout = () => {
    auth.logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar navbar-expand bg-white border-bottom px-4 py-2 sticky-top justify-content-between shadow-sm">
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

      <div className="d-flex align-items-center gap-3">
        <button type="button" className="btn btn-link text-secondary p-2 position-relative rounded-circle bg-light">
          <FaBell size={16} />
          <span className="position-absolute top-1 start-75 translate-middle p-1 bg-danger border border-light rounded-circle" />
        </button>

        <div className="d-flex align-items-center gap-2 border-start ps-3">
          <div className="text-end">
            <div className="fw-bold text-dark" style={{ fontSize: '0.85rem' }}>{displayName}</div>
            <small className="text-muted d-block" style={{ fontSize: '0.75rem', marginTop: '-2px' }}>
              {auth.user?.role ? `${auth.user.role} • FPT University` : 'FPT University'}
            </small>
          </div>
          {hasAvatar ? (
            <img
              src={auth.user.avatarUrl}
              alt={displayName}
              className="rounded-circle"
              style={{ width: '36px', height: '36px', objectFit: 'cover' }}
              onError={() => setAvatarError(true)}
            />
          ) : (
            <div
              className="rounded-circle bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center fw-bold"
              style={{ width: '36px', height: '36px', fontSize: '0.85rem' }}
            >
              {avatarInitial}
            </div>
          )}
        </div>

        <button
          type="button"
          className="btn btn-outline-danger btn-sm px-2 py-1"
          onClick={handleLogout}
          style={{ fontSize: '0.78rem' }}
        >
          <FaSignOutAlt className="me-1" size={12} />
          Đăng xuất
        </button>
      </div>
    </header>
  );
};

export default Header;

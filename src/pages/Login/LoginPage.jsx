import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Form, Alert, Stack } from 'react-bootstrap';
import { useAuth } from '../../auth/AuthContext';

const roleOptions = ['Student', 'Admin', 'Mentor', 'Committee'];

const LoginPage = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student');
  const [error, setError] = useState('');

  const isValidFptEmail = (value) => /^[^\s@]+@fpt\.edu\.vn$/i.test(value.trim());

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Vui lòng nhập email và mật khẩu.');
      return;
    }

    if (!isValidFptEmail(email)) {
      setError('Email phải có đuôi @fpt.edu.vn.');
      return;
    }

    const result = await auth.login({ username: email.trim(), password, role });
    if (!result.success) {
      setError(result.message);
      return;
    }

    if (result.profileRequired) {
      navigate('/profile', { replace: true });
      return;
    }

    navigate('/dashboard', { replace: true });
  };

  const handleRegister = () => {
    if (role === 'Student') {
      navigate('/register');
      return;
    }
    window.location.href =
      'mailto:trintse180561@fpt.edu.vn?subject=Y%C3%AAu%20c%E1%BA%A7u%20t%C3%A0i%20kho%E1%BA%A3n%20Mentor%20ho%E1%BA%B7c%20Committee&body=Xin%20ch%C3%A0o%20Admin%2C%0A%0AT%C3%B4i%20mu%E1%BB%91n%20%C4%91%C4%83ng%20k%C3%BD%20vai%20tr%C3%B2%20' +
      encodeURIComponent(role) +
      '.%0A%0AMong%20admin%20h%E1%BB%8Fi%20tr%E1%BB%A3.%0A';
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', backgroundColor: '#f3f6fb' }}>
      <Card className="shadow-sm" style={{ width: '100%', maxWidth: '520px' }}>
        <Card.Body className="p-4">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Đăng nhập</h2>
            <p className="text-muted mb-0">Chọn vai trò của bạn rồi đăng nhập bằng email FPT.</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="loginEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Tên của bạn@fpt.edu.vn"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="loginRole">
              <Form.Label>Đăng nhập như</Form.Label>
              <div className="d-flex flex-wrap gap-2">
                {roleOptions.map((option) => (
                  <Button
                    key={option}
                    type="button"
                    variant={option === role ? 'success' : 'outline-secondary'}
                    className="py-2 px-3"
                    onClick={() => setRole(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </Form.Group>

            <Form.Group className="mb-4" controlId="loginPassword">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control
                type="password"
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </Form.Group>

            <Button type="submit" className="w-100 py-2 mb-3" style={{ backgroundColor: '#103d2b', borderColor: '#103d2b' }}>
              Đăng nhập với vai trò {role}
            </Button>
          </Form>

          <Stack gap={2}>
            <Button variant="outline-secondary" className="w-100 py-2" onClick={handleRegister}>
              {role === 'Student' ? 'Đăng ký' : 'Liên hệ admin'}
            </Button>
          </Stack>

          <div className="text-center mt-3 text-muted" style={{ fontSize: '0.9rem' }}>
            Admin email: trintse180561@fpt.edu.vn • SĐT: 0394436546
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default LoginPage;

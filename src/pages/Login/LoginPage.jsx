import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Form, Alert, Stack } from 'react-bootstrap';
import { useAuth } from '../../auth/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const isValidFptEmail = (value) => {
    return /^[^\s@]+@fpt\.edu\.vn$/i.test(value.trim());
  };

  const handleSubmit = (event) => {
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

    auth.login({ username: email.trim() });
    navigate('/dashboard', { replace: true });
  };

  const handleGoogleLogin = () => {
    setError('');
    auth.login({ username: 'google-user@fpt.edu.vn' });
    navigate('/dashboard', { replace: true });
  };

  const handleRegister = () => {
    navigate('/register');
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', backgroundColor: '#f3f6fb' }}>
      <Card className="shadow-sm" style={{ width: '100%', maxWidth: '460px' }}>
        <Card.Body className="p-4">
          <div className="text-center mb-4">
            <h2 className="fw-bold">Đăng nhập</h2>
            <p className="text-muted mb-0">Sử dụng email FPT để vào dashboard hoặc đăng nhập bằng Google.</p>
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
              Đăng nhập
            </Button>
          </Form>

          <Stack gap={2}>
            <Button variant="outline-secondary" className="w-100 py-2" onClick={handleGoogleLogin}>
              Đăng nhập bằng Google
            </Button>
            <Button variant="outline-primary" className="w-100 py-2" onClick={handleRegister}>
              Đăng ký
            </Button>
          </Stack>

          <div className="text-center mt-3 text-muted" style={{ fontSize: '0.9rem' }}>
            Email chỉ chấp nhận dạng `username@fpt.edu.vn`.
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default LoginPage;

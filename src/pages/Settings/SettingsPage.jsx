import { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row, Table, Alert } from 'react-bootstrap';
import { useAuth } from '../../auth/AuthContext';

const SettingsPage = () => {
  const auth = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(auth.user?.username || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newAccountEmail, setNewAccountEmail] = useState('');
  const [newAccountPassword, setNewAccountPassword] = useState('');
  const [newAccountRole, setNewAccountRole] = useState('Mentor');
  const [adminMessage, setAdminMessage] = useState('');
  const [pendingAccounts, setPendingAccounts] = useState([]);

  const loadPendingAccounts = async () => {
    const result = await auth.getPendingAccounts();
    if (result.success) {
      setPendingAccounts(result.accounts);
    } else {
      setAdminMessage(result.message);
    }
  };

  useEffect(() => {
    if (auth.user?.role === 'Admin') {
      loadPendingAccounts();
    }
  }, [auth.user]);

  const handleSave = (event) => {
    event.preventDefault();
    alert('Thông tin đã được lưu (demo).');
  };

  const handleCreateAccount = async (event) => {
    event.preventDefault();
    setAdminMessage('');

    const result = await auth.createAccount({
      username: newAccountEmail,
      password: newAccountPassword,
      role: newAccountRole,
    });

    if (!result.success) {
      setAdminMessage(result.message);
      return;
    }

    setAdminMessage(`Tạo tài khoản ${newAccountRole} thành công. Chờ duyệt.`);
    setNewAccountEmail('');
    setNewAccountPassword('');
    loadPendingAccounts();
  };

  const handleApprove = async (account) => {
    setAdminMessage('');
    const result = await auth.approveAccount(account.id);
    if (!result.success) {
      setAdminMessage(result.message);
      return;
    }
    setAdminMessage(`Đã duyệt ${account.username}.`);
    loadPendingAccounts();
  };

  return (
    <div className="px-1 py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark m-0" style={{ letterSpacing: '-0.5px' }}>Cài đặt tài khoản</h3>
          <p className="text-muted small m-0 mt-1" style={{ fontSize: '0.82rem' }}>
            {auth.user?.role === 'Admin'
              ? 'Admin có thể tạo và duyệt tài khoản Mentor/Committee.'
              : 'Cập nhật thông tin cá nhân và thay đổi mật khẩu.'}
          </p>
        </div>
      </div>

      {auth.user?.role === 'Admin' && (
        <>
          {adminMessage && <Alert variant="info">{adminMessage}</Alert>}

          <Card className="shadow-sm p-4 rounded-4 mb-4">
            <h5 className="fw-bold mb-3">Tạo tài khoản mới</h5>
            <Form onSubmit={handleCreateAccount}>
              <Row className="g-3">
                <Col md={5}>
                  <Form.Group controlId="adminNewUserEmail" className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="example@fpt.edu.vn"
                      value={newAccountEmail}
                      onChange={(e) => setNewAccountEmail(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group controlId="adminNewUserRole" className="mb-3">
                    <Form.Label>Vai trò</Form.Label>
                    <Form.Select value={newAccountRole} onChange={(e) => setNewAccountRole(e.target.value)}>
                      <option>Mentor</option>
                      <option>Committee</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group controlId="adminNewUserPassword" className="mb-3">
                    <Form.Label>Mật khẩu</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Mật khẩu"
                      value={newAccountPassword}
                      onChange={(e) => setNewAccountPassword(e.target.value)}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Button type="submit" className="px-4 py-2" style={{ backgroundColor: '#103d2b', borderColor: '#103d2b' }}>
                Tạo tài khoản
              </Button>
            </Form>
          </Card>

          <Card className="shadow-sm p-4 rounded-4 mb-4">
            <h5 className="fw-bold mb-3">Danh sách tài khoản chờ duyệt</h5>
            <Table striped hover responsive>
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Vai trò</th>
                  <th>Trạng thái</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {pendingAccounts.map((account) => (
                  <tr key={account.id}>
                    <td>{account.username}</td>
                    <td>{account.role}</td>
                    <td>{account.approved ? 'Đã duyệt' : 'Chờ duyệt'}</td>
                    <td>
                      {!account.approved && (
                        <Button size="sm" variant="success" onClick={() => handleApprove(account)}>
                          Duyệt
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </>
      )}

      <Card className="shadow-sm p-4 rounded-4">
        <Form onSubmit={handleSave}>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group controlId="settingsFullName" className="mb-3">
                <Form.Label>Họ và tên</Form.Label>
                <Form.Control
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="settingsEmail" className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Form.Text className="text-muted">Email cần thuộc đuôi @fpt.edu.vn.</Form.Text>
              </Form.Group>
            </Col>
          </Row>

          <Row className="g-3">
            <Col md={6}>
              <Form.Group controlId="settingsCurrentPassword" className="mb-3">
                <Form.Label>Mật khẩu hiện tại</Form.Label>
                <Form.Control
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="settingsNewPassword" className="mb-3">
                <Form.Label>Mật khẩu mới</Form.Label>
                <Form.Control
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          <Button type="submit" className="px-4 py-2" style={{ backgroundColor: '#103d2b', borderColor: '#103d2b' }}>
            Lưu cài đặt
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default SettingsPage;

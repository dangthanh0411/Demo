import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Row, Col, Card, Badge, Button, Table, ProgressBar, Nav } from 'react-bootstrap';
import { FaArrowLeft, FaFolderOpen, FaUsers } from 'react-icons/fa';
import { getMentorClassById } from '../../../data/mentorClassData';

const MentorClassDetail = () => {
  const { classId } = useParams();
  const navigate = useNavigate();
  const classData = getMentorClassById(classId);
  const [activeTab, setActiveTab] = useState('projects');

  if (!classData) {
    return (
      <div className="p-4">
        <p className="text-muted">Không tìm thấy lớp học.</p>
        <Button variant="outline-secondary" onClick={() => navigate('/mentor/classes')}>
          Quay lại danh sách Class
        </Button>
      </div>
    );
  }

  const statusVariant = (status) => {
    if (status === 'In Progress') return 'primary';
    if (status === 'On Hold') return 'warning';
    return 'secondary';
  };

  return (
    <div className="px-1 py-2" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <Button
        variant="link"
        className="text-decoration-none text-secondary p-0 mb-3 d-flex align-items-center gap-2"
        onClick={() => navigate('/mentor/classes')}
      >
        <FaArrowLeft size={12} /> Quay lại Class
      </Button>

      <div className="mb-4">
        <h3 className="fw-bold text-dark m-0">{classData.name}</h3>
        <p className="text-muted small m-0 mt-1">
          {classData.code} · {classData.semester} · {classData.campus}
        </p>
      </div>

      <Nav variant="pills" className="mb-4 gap-2">
        <Nav.Item>
          <Nav.Link
            active={activeTab === 'projects'}
            onClick={() => setActiveTab('projects')}
            className="rounded-3 px-4 fw-semibold"
            style={activeTab === 'projects' ? { backgroundColor: '#103d2b' } : {}}
          >
            <FaFolderOpen className="me-2" size={14} />
            Project ({classData.projects.length})
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link
            active={activeTab === 'groups'}
            onClick={() => setActiveTab('groups')}
            className="rounded-3 px-4 fw-semibold"
            style={activeTab === 'groups' ? { backgroundColor: '#103d2b' } : {}}
          >
            <FaUsers className="me-2" size={14} />
            Nhóm sinh viên ({classData.groups.length})
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {activeTab === 'projects' && (
        <Row className="g-3">
          {classData.projects.map((project) => (
            <Col key={project.id} lg={6}>
              <Card className="border-0 shadow-sm rounded-4 h-100">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold m-0">{project.title}</h5>
                    <Badge bg={statusVariant(project.status)} className="bg-opacity-10 text-dark rounded-2">
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-muted small mb-3">{project.topic}</p>
                  <div className="d-flex justify-content-between small mb-2">
                    <span className="text-secondary">Tiến độ</span>
                    <span className="fw-bold">{project.progress}%</span>
                  </div>
                  <ProgressBar now={project.progress} variant="success" style={{ height: 6 }} className="rounded-pill" />
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {activeTab === 'groups' && (
        <Card className="border-0 shadow-sm rounded-4">
          <Card.Body className="p-0">
            <Table responsive className="mb-0 align-middle">
              <thead className="bg-light">
                <tr className="small text-muted text-uppercase">
                  <th className="ps-4 py-3">Mã nhóm</th>
                  <th className="py-3">Tên nhóm</th>
                  <th className="py-3">Đề tài / Project</th>
                  <th className="py-3">Thành viên</th>
                  <th className="py-3">Tiến độ</th>
                  <th className="pe-4 py-3">Hoạt động</th>
                </tr>
              </thead>
              <tbody>
                {classData.groups.map((group) => (
                  <tr key={group.id}>
                    <td className="ps-4 fw-bold">{group.id}</td>
                    <td>{group.name}</td>
                    <td>{group.project}</td>
                    <td className="small text-secondary">{group.members.join(', ')}</td>
                    <td style={{ minWidth: 120 }}>
                      <div className="d-flex align-items-center gap-2">
                        <ProgressBar now={group.progress} variant="success" style={{ height: 6, flex: 1 }} className="rounded-pill" />
                        <span className="small fw-bold">{group.progress}%</span>
                      </div>
                    </td>
                    <td className="pe-4 small text-muted">{group.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default MentorClassDetail;

import React, { useState } from 'react';
import { Row, Col, Card, Form, Button, InputGroup, Nav, Table, Badge, Alert, ListGroup } from 'react-bootstrap';
import { FaBookOpen, FaPlus, FaFolderOpen, FaTasks, FaUsers, FaDownload, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const MyCourse = () => {
  const navigate = useNavigate();

  // ================= STATE DANH SÁCH KHÓA HỌC =================
  const [courses, setCourses] = useState([
    { 
      id: 'PRJ301', 
      name: 'Java Web Application Development', 
      code: 'FA26_PRJ301', 
      teacher: 'Dr. Nguyen Van A',
      status: 'Active',
      materials: [
        { title: 'Course Syllabus & Grading Criteria', type: 'Guideline', date: '15/05/2026' },
        { title: 'Lecture 01: Servlet & JSP Fundamentals', type: 'Slide', date: '18/05/2026' },
        { title: 'Lecture 02: Session Management & MVC Pattern', type: 'Slide', date: '25/05/2026' },
      ],
      assignments: [
        { title: 'Milestone 1: Project Proposal & Scope', deadline: '10/06/2026', status: 'Submitted' },
        { title: 'Milestone 2: Database Design & Architecture', deadline: '24/06/2026', status: 'Pending' },
      ],
      members: [
        { id: 'HE170123', name: 'Nguyễn Bảo Đạt', role: 'Student' },
        { id: 'HE170456', name: 'Alex Nguyen', role: 'Student' },
        { id: 'HE170789', name: 'Sarah Chen', role: 'Student' },
      ]
    },
    { 
      id: 'SWE302', 
      name: 'Software Requirement Engineering', 
      code: 'FA26_SWE302', 
      teacher: 'Prof. Elena Sato',
      status: 'Active',
      materials: [
        { title: 'SRS IEEE Template Standard', type: 'Guideline', date: '12/05/2026' },
        { title: 'Chapter 1: Functional vs Non-Functional Requirements', type: 'Slide', date: '19/05/2026' },
      ],
      assignments: [
        { title: 'SRS Draft Submission', deadline: '15/06/2026', status: 'Pending' },
      ],
      members: [
        { id: 'HE170123', name: 'Nguyễn Bảo Đạt', role: 'Student' },
        { id: 'HE170999', name: 'Minh Tu', role: 'Student' },
      ]
    }
  ]);

  // ================= STATE ĐIỀU KHIỂN GIAO DIỆN =================
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);
  const [activeTab, setActiveTab] = useState('materials');
  const [inputCode, setInputCode] = useState('');
  const [alertConfig, setAlertConfig] = useState({ show: false, message: '', variant: 'danger' });

  // ================= XỬ LÝ NGHIỆP VỤ (BUSINESS LOGIC) =================

  // Thực hiện chức năng Join Course (UC-07) áp dụng các Business Rules từ tài liệu
  const handleJoinCourse = (e) => {
    e.preventDefault();
    const cleanCode = inputCode.trim().toUpperCase();

    if (!cleanCode) return;

    // Giả lập danh sách mã lớp hợp lệ tồn tại trên hệ thống dữ liệu toàn cục
    const mockSystemCourses = {
      'FA26_PRJ302': { id: 'PRJ302', name: 'Advanced Java Web Development', teacher: 'Dr. Robert Fox', status: 'Active' },
      'SP26_MOCK_CLOSED': { id: 'ITS301', name: 'Introduction to IoT Systems', teacher: 'Prof. Old Tech', status: 'Closed' }
    };

    // 1. Kiểm tra xem sinh viên đã tham gia lớp này chưa (Áp dụng BR-12: No Duplicate Enrollment)
    const isAlreadyEnrolled = courses.some(c => c.code === cleanCode || c.id === cleanCode);
    if (isAlreadyEnrolled) {
      showAlert('Bạn đã tham gia khóa học này rồi! Hệ thống không cho phép đăng ký trùng lặp.', 'warning');
      return;
    }

    // 2. Kiểm tra mã lớp có tồn tại không
    const targetCourse = mockSystemCourses[cleanCode];
    if (!targetCourse) {
      showAlert('Mã lớp học không tồn tại trên hệ thống. Vui lòng kiểm tra lại!', 'danger');
      return;
    }

    // 3. Kiểm tra trạng thái khóa học (Áp dụng BR-11: Active Course Only)
    if (targetCourse.status === 'Closed') {
      showAlert('Khóa học này đã đóng (Closed) và không tiếp nhận thành viên mới.', 'danger');
      return;
    }

    // 4. Nếu hợp lệ, tiến hành thêm mới khóa học vào danh sách cá nhân của sinh viên
    const newEnrolledCourse = {
      ...targetCourse,
      materials: [{ title: 'Welcome & Introduction Syllabus', type: 'Guideline', date: '03/06/2026' }],
      assignments: [{ title: 'Initial Team Formation Quiz', deadline: '20/06/2026', status: 'Pending' }],
      members: [
        { id: 'HE170123', name: 'Nguyễn Bảo Đạt', role: 'Student' },
        { id: 'SYSTEM', name: targetCourse.teacher, role: 'Teacher' }
      ]
    };

    setCourses([...courses, newEnrolledCourse]);
    setSelectedCourse(newEnrolledCourse);
    setInputCode('');
    showAlert(`Chúc mừng! Bạn đã tham gia thành công vào lớp ${targetCourse.name}.`, 'success');
  };

  const showAlert = (message, variant) => {
    setAlertConfig({ show: true, message, variant });
    setTimeout(() => setAlertConfig(prev => ({ ...prev, show: false })), 5000);
  };

  return (
    <div className="container-fluid px-4 py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      
      {/* Nút quay lại Dashboard */}
      <Button 
        variant="link" 
        className="text-decoration-none text-secondary p-0 mb-3 small d-flex align-items-center gap-2" 
        onClick={() => navigate('/dashboard')}
      >
        <FaArrowLeft size={12} /> Quay lại Dashboard
      </Button>

      {/* Tiêu đề & Ô nhập Mã tham gia khóa học */}
      <Row className="align-items-center g-3 mb-4">
        <Col md={6}>
          <h3 className="fw-bold text-dark m-0">Khóa Học Của Tôi</h3>
          <p className="text-muted small m-0 mt-1">Xem tài liệu môn học, tiến trình làm bài tập và thông tin lớp.</p>
        </Col>
        <Col md={6} className="d-flex justify-content-md-end">
          <Form onSubmit={handleJoinCourse} style={{ maxWidth: '400px', width: '100%' }}>
            <InputGroup className="shadow-sm rounded-3 overflow-hidden">
              <Form.Control 
                placeholder="Nhập Mã Lớp (Ví dụ: FA26_PRJ302)..." 
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                className="border-end-0 px-3"
              />
              <Button variant="success" type="submit" className="px-3 d-flex align-items-center gap-2 fw-semibold">
                <FaPlus size={12} /> Vào Lớp
              </Button>
            </InputGroup>
          </Form>
        </Col>
      </Row>

      {/* Thông báo Alert */}
      {alertConfig.show && (
        <Alert variant={alertConfig.variant} className="border-0 shadow-sm rounded-3 mb-4 py-2.5 small">
          {alertConfig.message}
        </Alert>
      )}

      {/* Khối nội dung chính */}
      <Row className="g-4">
        
        {/* Cột trái: Danh sách các lớp học hiện có */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm p-3 rounded-4 bg-white">
            <span className="text-muted small fw-bold text-uppercase mb-3 d-block" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>
              Danh sách lớp học ({courses.length})
            </span>
            <ListGroup variant="flush" className="gap-2">
              {courses.map((course) => {
                const isSelected = selectedCourse && selectedCourse.id === course.id;
                return (
                  <ListGroup.Item 
                    key={course.id}
                    onClick={() => { setSelectedCourse(course); setActiveTab('materials'); }}
                    className="border rounded-3 p-3 text-start position-relative shadow-sm"
                    style={{ 
                      cursor: 'pointer',
                      backgroundColor: isSelected ? '#f0fdf4' : '#ffffff',
                      borderColor: isSelected ? '#22c55e' : '#e5e7eb',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <span className="fw-bold text-dark text-truncate" style={{ fontSize: '0.9rem', maxWidth: '85%' }}>
                        {course.name}
                      </span>
                      <Badge bg={course.status === 'Active' ? 'success-subtle' : 'secondary-subtle'} className={course.status === 'Active' ? 'text-success' : 'text-secondary'}>
                        {course.status}
                      </Badge>
                    </div>
                    <div className="text-muted small d-flex justify-content-between align-items-center" style={{ fontSize: '0.75rem' }}>
                      <span>Mã: <strong>{course.code}</strong></span>
                      <span className="text-truncate" style={{ maxWidth: '50%' }}>{course.teacher}</span>
                    </div>
                  </ListGroup.Item>
                );
              })}
            </ListGroup>
          </Card>
        </Col>

        {/* Cột phải: Khu vực Chi tiết Khóa học đang được chọn */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm p-4 rounded-4 bg-white h-100">
            {selectedCourse ? (
              <>
                {/* Header chi tiết khóa học */}
                <div className="border-bottom pb-3 mb-3">
                  <div className="d-flex align-items-center gap-2 text-success mb-1">
                    <FaBookOpen className="fs-5" />
                    <span className="fw-bold font-monospace" style={{ fontSize: '0.85rem' }}>{selectedCourse.id}</span>
                  </div>
                  <h4 className="fw-bold text-dark mb-1">{selectedCourse.name}</h4>
                  <span className="text-muted small">
                    Giảng viên: <strong className="text-dark">{selectedCourse.teacher}</strong> | Mã lớp học: <strong className="text-dark">{selectedCourse.code}</strong>
                  </span>
                </div>

                {/* Thanh điều hướng Tab bên trong Lớp học */}
                <Nav variant="tabs" activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="border-bottom mb-3 small fw-semibold">
                  <Nav.Item>
                    <Nav.Link eventKey="materials" className="d-flex align-items-center gap-2 py-2 px-3 text-secondary">
                      <FaFolderOpen size={13} /> Tài Liệu Môn Học
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="assignments" className="d-flex align-items-center gap-2 py-2 px-3 text-secondary">
                      <FaTasks size={13} /> Bài Tập & Tiến Độ
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="members" className="d-flex align-items-center gap-2 py-2 px-3 text-secondary">
                      <FaUsers size={13} /> Thành Viên Lớp
                    </Nav.Link>
                  </Nav.Item>
                </Nav>

                {/* Nội dung tương ứng theo từng Tab */}
                <div className="py-2">
                  
                  {/* TAB 1: TÀI LIỆU (MATERIALS) */}
                  {activeTab === 'materials' && (
                    <div className="table-responsive">
                      <Table hover align="middle" className="border-0 mb-0">
                        <thead>
                          <tr className="table-light text-muted small" style={{ fontSize: '0.75rem' }}>
                            <th className="border-0">TÊN TÀI LIỆU</th>
                            <th className="border-0">LOẠI</th>
                            <th className="border-0">NGÀY ĐĂNG</th>
                            <th className="border-0 text-center">TẢI VỀ</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedCourse.materials.map((material, idx) => (
                            <tr key={idx} style={{ fontSize: '0.82rem' }}>
                              <td className="border-0 py-3 fw-medium text-dark">{material.title}</td>
                              <td className="border-0">
                                <Badge bg={material.type === 'Slide' ? 'primary-subtle' : 'info-subtle'} className={material.type === 'Slide' ? 'text-primary' : 'text-info'}>
                                  {material.type}
                                </Badge>
                              </td>
                              <td className="border-0 text-muted">{material.date}</td>
                              <td className="border-0 text-center">
                                <Button variant="light" size="sm" className="rounded-circle p-1.5 border" title="Tải xuống">
                                  <FaDownload size={11} className="text-secondary" />
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  )}

                  {/* TAB 2: BÀI TẬP / TIẾN TRÌNH (ASSIGNMENTS) */}
                  {activeTab === 'assignments' && (
                    <div className="table-responsive">
                      <Table hover align="middle" className="border-0 mb-0">
                        <thead>
                          <tr className="table-light text-muted small" style={{ fontSize: '0.75rem' }}>
                            <th className="border-0">BÀI TẬP / CỘT MỐC GIAO</th>
                            <th className="border-0">HẠN CHÓT</th>
                            <th className="border-0">TRẠNG THÁI</th>
                            <th className="border-0 text-center">KHÔNG GIAN NỘP</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedCourse.assignments.map((asm, idx) => (
                            <tr key={idx} style={{ fontSize: '0.82rem' }}>
                              <td className="border-0 py-3 fw-medium text-dark">{asm.title}</td>
                              <td className="border-0 text-danger fw-semibold">{asm.deadline}</td>
                              <td className="border-0">
                                <Badge bg={asm.status === 'Submitted' ? 'success' : 'warning-subtle'} className={asm.status === 'Submitted' ? '' : 'text-warning'}>
                                  {asm.status === 'Submitted' ? 'Đã Nộp' : 'Chưa Nộp'}
                                </Badge>
                              </td>
                              <td className="border-0 text-center">
                                <Button 
                                  variant="dark" 
                                  size="sm" 
                                  className="rounded-3 px-3 py-1 small" 
                                  style={{ fontSize: '0.75rem' }} 
                                  onClick={() => navigate('/dashboard')}
                                >
                                  Nộp File
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  )}

                  {/* TAB 3: THÀNH VIÊN LỚP (MEMBERS) */}
                  {activeTab === 'members' && (
                    <div className="table-responsive">
                      <Table hover align="middle" className="border-0 mb-0">
                        <thead>
                          <tr className="table-light text-muted small" style={{ fontSize: '0.75rem' }}>
                            <th className="border-0">MÃ THÀNH VIÊN</th>
                            <th className="border-0">HỌ VÀ TÊN</th>
                            <th className="border-0">VAI TRÒ</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedCourse.members.map((member, idx) => (
                            <tr key={idx} style={{ fontSize: '0.85rem' }}>
                              <td className="border-0 py-2.5 font-monospace fw-bold text-secondary">{member.id}</td>
                              <td className="border-0 fw-medium text-dark">{member.name}</td>
                              <td className="border-0">
                                <Badge bg={member.role === 'Teacher' ? 'danger-subtle' : 'light'} className={member.role === 'Teacher' ? 'text-danger' : 'text-dark border'}>
                                  {member.role === 'Teacher' ? 'Giảng Viên' : 'Sinh Viên'}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>
                  )}

                </div>
              </>
            ) : (
              <div className="text-center py-5">
                <p className="text-muted small">Vui lòng chọn một khóa học bên danh sách trái để xem thông tin chi tiết.</p>
              </div>
            )}
          </Card>
        </Col>

      </Row>
    </div>
  );
};

export default MyCourse;
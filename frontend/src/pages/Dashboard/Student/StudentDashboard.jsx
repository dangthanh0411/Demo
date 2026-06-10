import React, { useState } from 'react';
import { Row, Col, Card, ProgressBar, Badge, Button, Table, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/AuthContext';
import { 
  FaCheckCircle, FaArrowUp, FaPlus, FaBrain, FaRegCommentDots, 
  FaChevronRight, FaChevronLeft, FaUserPlus, FaTrashAlt 
} from 'react-icons/fa';
import { BiCalendarExclamation } from 'react-icons/bi';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const displayName = auth.user?.fullName?.trim() || auth.user?.username?.split('@')[0] || 'bạn';

  // ================= STATE QUẢN LÝ THÀNH VIÊN NHÓM =================
  const [teamMembers, setTeamMembers] = useState([
    { name: 'Alex Nguyen', role: 'Leader / Frontend', email: 'alex.n@university.edu', tasks: '4 active', status: 'Online', variant: 'success' },
    { name: 'Sarah Chen', role: 'Backend Engineer', email: 's.chen@university.edu', tasks: '2 active', status: 'Away', variant: 'warning' },
    { name: 'Minh Tu', role: 'Data Scientist', email: 'tu.m@university.edu', tasks: '2 active', status: 'Online', variant: 'success' },
  ]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Frontend Engineer');

  // ================= STATE QUẢN LÝ KANBAN TASKS =================
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Database Schema Review', description: 'Review constraints with team.', status: 'To Do', priority: 'High', assignees: ['AN', 'SC'] },
    { id: 2, title: 'UI Component Library', description: 'Implementing design system...', status: 'In Progress', priority: 'Normal', assignees: ['AN'] },
    { id: 3, title: 'Topic Approval', description: 'Defended successfully.', status: 'Completed', priority: 'Done', assignees: ['SD&F'] }
  ]);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskStatus, setNewTaskStatus] = useState('To Do');
  const [newTaskPriority, setNewTaskPriority] = useState('Normal');

  // ================= STATE TƯƠNG TÁC AI MATCHING =================
  const [requestedMentors, setRequestedMentors] = useState([]);

  // Cấu hình cố định cho tiến trình Milestones
  const projectMilestones = [
    { name: 'Proposal', status: 'completed' },
    { name: 'Requirement', status: 'completed' },
    { name: 'Design', status: 'current' },
    { name: 'Development', status: 'upcoming' },
    { name: 'Testing', status: 'upcoming' },
    { name: 'Final Sub', status: 'upcoming' },
  ];

  // ================= XỬ LÝ HÀM CHỨC NĂNG =================
  
  // 1. Thêm công việc mới vào bảng Kanban
  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      description: newTaskDesc,
      status: newTaskStatus,
      priority: newTaskPriority,
      assignees: ['AN'] // Mặc định gán cho user hiện tại đăng nhập
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
    setNewTaskDesc('');
    setNewTaskStatus('To Do');
    setNewTaskPriority('Normal');
    setShowTaskModal(false);
  };

  // 2. Dịch chuyển trạng thái Task (Ví dụ: To Do -> In Progress -> Completed)
  const moveTaskStatus = (id, currentStatus, direction) => {
    const statuses = ['To Do', 'In Progress', 'Completed'];
    let currentIndex = statuses.indexOf(currentStatus);
    let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

    if (nextIndex >= 0 && nextIndex < statuses.length) {
      setTasks(tasks.map(t => t.id === id ? { ...t, status: statuses[nextIndex], priority: statuses[nextIndex] === 'Completed' ? 'Done' : t.priority } : t));
    }
  };

  // 3. Xử lý gửi lời mời thành viên tham gia nhóm
  const handleInviteMember = (e) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    if (teamMembers.length >= 5) {
      alert("Nhóm đã đạt số lượng thành viên tối đa (5 thành viên) theo quy định!");
      return;
    }

    const newMember = {
      name: inviteName,
      role: inviteRole,
      email: inviteEmail,
      tasks: '0 active',
      status: 'Online',
      variant: 'success'
    };

    setTeamMembers([...teamMembers, newMember]);
    setInviteName('');
    setInviteEmail('');
    setShowInviteModal(false);
  };

  // 4. Gửi yêu cầu kết nối Mentor khuyến nghị từ AI
  const handleToggleMentorRequest = (mentorName) => {
    if (requestedMentors.includes(mentorName)) {
      setRequestedMentors(requestedMentors.filter(name => name !== mentorName));
    } else {
      setRequestedMentors([...requestedMentors, mentorName]);
    }
  };

  return (
    <div className="px-2 py-3" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      
      {/* Header Chào hỏi */}
      <div className="mb-4">
        <h3 className="fw-bold text-dark m-0" style={{ letterSpacing: '-0.5px' }}>Xin chào, {displayName}</h3>
        <p className="text-muted small m-0 mt-1">
          Capstone Project: <strong className="text-dark">AI-Driven Logistics Optimization</strong>
        </p>
      </div>

      {/* 4 Thẻ Thống kê hàng đầu (Stats Cards) */}
      <Row className="g-3 mb-4">
        <Col xl={3} md={6}>
          <Card className="border-0 shadow-sm p-3 rounded-4 bg-white h-100">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div>
                <span className="text-muted small fw-medium text-uppercase" style={{ fontSize: '0.75rem' }}>Project Progress</span>
                <h3 className="fw-bold my-1">75%</h3>
              </div>
              <Badge bg="success-subtle" className="text-success border-0 px-2 py-1 rounded-3 small">
                <FaArrowUp className="me-1" /> +8% from last week
              </Badge>
            </div>
            <ProgressBar variant="success" now={75} style={{ height: '6px' }} className="mt-2 rounded-pill" />
          </Card>
        </Col>

        <Col xl={3} md={6}>
          <Card className="border-0 shadow-sm p-3 rounded-4 bg-white h-100">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <span className="text-muted small fw-medium text-uppercase" style={{ fontSize: '0.75rem' }}>Upcoming Deadlines</span>
                <h3 className="fw-bold my-1">3</h3>
                <span className="text-muted small">Next: Design Doc (3d)</span>
              </div>
              <Badge bg="danger" className="px-2 py-1 rounded-3 fw-normal" style={{ fontSize: '0.72rem' }}>Critical</Badge>
            </div>
          </Card>
        </Col>

        <Col xl={3} md={6}>
          <Card className="border-0 shadow-sm p-3 rounded-4 bg-white h-100">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <span className="text-muted small fw-medium text-uppercase" style={{ fontSize: '0.75rem' }}>Latest Evaluation</span>
                <h3 className="fw-bold my-1">8.5<span className="text-muted fs-6 fw-normal">/10</span></h3>
                <span className="text-muted small">Requirement Analysis Phase</span>
              </div>
              <Badge bg="success" className="px-2 py-1 rounded-3 fw-normal" style={{ fontSize: '0.72rem' }}>Excellent</Badge>
            </div>
          </Card>
        </Col>

        <Col xl={3} md={6}>
          <Card className="border-0 shadow-sm p-3 rounded-4 bg-white h-100">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <span className="text-muted small fw-medium text-uppercase" style={{ fontSize: '0.75rem' }}>Team Status</span>
                {/* Đếm số lượng động dựa vào mảng state teamMembers */}
                <h3 className="fw-bold my-1">{teamMembers.length}/5</h3>
                <span className="text-muted small">{5 - teamMembers.length} slot(s) remaining</span>
              </div>
              <Button 
                variant="primary-subtle" 
                className="text-primary px-2 py-1 rounded-3 fw-medium border-0 btn-sm" 
                style={{ fontSize: '0.72rem' }}
                onClick={() => setShowInviteModal(true)}
              >
                Invite
              </Button>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Tiến độ các Giai đoạn (Project Milestones Timeline) */}
      <Card className="border-0 shadow-sm p-4 rounded-4 mb-4 bg-white">
        <h5 className="fw-bold mb-4 text-dark" style={{ fontSize: '1.05rem' }}>Project Milestones</h5>
        <div className="position-relative d-flex justify-content-between align-items-center px-2">
          <div className="position-absolute start-0 end-0 bg-light" style={{ height: '4px', top: '14px', zIndex: 0 }} />
          
          {projectMilestones.map((milestone, idx) => (
            <div key={idx} className="text-center position-relative" style={{ zIndex: 1, flex: 1 }}>
              {milestone.status === 'completed' && (
                <FaCheckCircle className="text-success bg-white rounded-circle fs-4 mb-2" />
              )}
              {milestone.status === 'current' && (
                <div className="d-inline-block rounded-circle bg-success border border-4 border-white shadow-sm mb-2" style={{ width: '22px', height: '22px' }} />
              )}
              {milestone.status === 'upcoming' && (
                <div className="d-inline-block rounded-circle bg-light border border-2 border-secondary-subtle mb-2" style={{ width: '20px', height: '20px' }} />
              )}
              <div className={`small fw-semibold ${milestone.status === 'current' ? 'text-success' : 'text-muted'}`} style={{ fontSize: '0.8rem' }}>
                {milestone.name}
              </div>
              <span className="text-muted d-block" style={{ fontSize: '0.68rem' }}>
                {milestone.status === 'current' ? 'Current Phase' : milestone.status === 'upcoming' ? 'Upcoming' : 'Completed'}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Khối chính bên dưới tách làm 2 cột */}
      <Row className="g-4">
        {/* CỘT TRÁI: Tasks và Team Management */}
        <Col lg={8}>
          
          {/* Project Tasks (Kanban Board) */}
          <Card className="border-0 shadow-sm p-4 rounded-4 mb-4 bg-white">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold text-dark m-0" style={{ fontSize: '1.05rem' }}>Project Tasks</h5>
              <Button variant="dark" size="sm" className="rounded-3 px-3 py-1.5 d-flex align-items-center gap-1 small" onClick={() => setShowTaskModal(true)}>
                <FaPlus size={11} /> New Task
              </Button>
            </div>
            
            <Row className="g-3">
              {/* CỘT TO DO */}
              <Col md={4}>
                <div className="p-2 rounded-3" style={{ backgroundColor: '#fdfdfd' }}>
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="rounded-circle bg-secondary d-inline-block" style={{ width: '7px', height: '7px' }} />
                    <span className="fw-bold text-secondary small text-uppercase">To Do</span>
                    <Badge bg="light" className="text-dark border rounded-pill ms-auto">
                      {tasks.filter(t => t.status === 'To Do').length}
                    </Badge>
                  </div>
                  
                  {tasks.filter(t => t.status === 'To Do').map(task => (
                    <Card key={task.id} className="border border-light-subtle shadow-sm p-3 rounded-3 mb-2 bg-white">
                      <h6 className="fw-bold mb-1 small text-dark">{task.title}</h6>
                      {task.description && <p className="text-muted small mb-2" style={{ fontSize: '0.72rem' }}>{task.description}</p>}
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <div className="d-flex gap-1">
                          {task.assignees.map((as, i) => (
                            <span key={i} className="rounded-circle bg-success-subtle text-success small d-flex align-items-center justify-content-center fw-bold" style={{ width: '22px', height: '22px', fontSize: '9px' }}>{as}</span>
                          ))}
                        </div>
                        <div className="d-flex align-items-center gap-1">
                          <Badge bg="danger-subtle" className="text-danger border-0 small">{task.priority}</Badge>
                          <Button variant="link" className="p-0 text-primary ms-1" onClick={() => moveTaskStatus(task.id, task.status, 'next')} title="Move to In Progress">
                            <FaChevronRight size={12} />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Col>

              {/* CỘT IN PROGRESS */}
              <Col md={4}>
                <div className="p-2 rounded-3">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="rounded-circle bg-primary d-inline-block" style={{ width: '7px', height: '7px' }} />
                    <span className="fw-bold text-primary small text-uppercase">In Progress</span>
                    <Badge bg="primary-subtle" className="text-primary rounded-pill ms-auto">
                      {tasks.filter(t => t.status === 'In Progress').length}
                    </Badge>
                  </div>
                  
                  {tasks.filter(t => t.status === 'In Progress').map(task => (
                    <Card key={task.id} className="border border-light-subtle shadow-sm p-3 rounded-3 mb-2 bg-white" style={{ borderLeft: '3px solid #0d6efd' }}>
                      <h6 className="fw-bold mb-1 small text-dark">{task.title}</h6>
                      {task.description && <p className="text-muted small mb-2" style={{ fontSize: '0.72rem' }}>{task.description}</p>}
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <Button variant="link" className="p-0 text-secondary" onClick={() => moveTaskStatus(task.id, task.status, 'prev')} title="Move back to To Do">
                          <FaChevronLeft size={12} />
                        </Button>
                        <div className="d-flex align-items-center gap-1">
                          <Badge bg="primary-subtle" className="text-primary border-0 small">{task.priority}</Badge>
                          <Button variant="link" className="p-0 text-success ms-1" onClick={() => moveTaskStatus(task.id, task.status, 'next')} title="Move to Completed">
                            <FaChevronRight size={12} />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Col>

              {/* CỘT COMPLETED */}
              <Col md={4}>
                <div className="p-2 rounded-3">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="rounded-circle bg-success d-inline-block" style={{ width: '7px', height: '7px' }} />
                    <span className="fw-bold text-success small text-uppercase">Completed</span>
                    <Badge bg="success-subtle" className="text-success rounded-pill ms-auto">
                      {tasks.filter(t => t.status === 'Completed').length}
                    </Badge>
                  </div>
                  
                  {tasks.filter(t => t.status === 'Completed').map(task => (
                    <Card key={task.id} className="border border-light-subtle shadow-sm p-3 rounded-3 mb-2 bg-white opacity-75">
                      <h6 className="fw-bold mb-1 small text-decoration-line-through text-muted">{task.title}</h6>
                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <Button variant="link" className="p-0 text-secondary" onClick={() => moveTaskStatus(task.id, task.status, 'prev')} title="Move back to In Progress">
                          <FaChevronLeft size={12} />
                        </Button>
                        <Badge bg="success-subtle" className="text-success border border-success-subtle small">Done</Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </Col>
            </Row>
          </Card>

          {/* Team Management Table */}
          <Card className="border-0 shadow-sm p-4 rounded-4 bg-white">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark m-0" style={{ fontSize: '1.05rem' }}>Team Management</h5>
              <Button variant="outline-primary" size="sm" className="rounded-3 px-3 py-1 small" onClick={() => setShowInviteModal(true)}>Invite Member</Button>
            </div>
            <div className="table-responsive">
              <Table hover align="middle" className="border-0 mb-0">
                <thead className="table-light border-0">
                  <tr className="text-muted small" style={{ fontSize: '0.78rem' }}>
                    <th className="border-0">MEMBER</th>
                    <th className="border-0">ROLE</th>
                    <th className="border-0">TASKS</th>
                    <th className="border-0">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map((member, index) => (
                    <tr key={index} style={{ fontSize: '0.85rem' }}>
                      <td className="border-0 py-3">
                        <div className="d-flex align-items-center gap-2">
                          <div className="rounded-circle bg-dark-subtle text-dark fw-bold d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', fontSize: '11px' }}>
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="fw-bold text-dark">{member.name}</div>
                            <div className="text-muted small" style={{ fontSize: '0.72rem' }}>{member.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="border-0 text-muted">{member.role}</td>
                      <td className="border-0 text-dark fw-medium">{member.tasks}</td>
                      <td className="border-0">
                        <span className="d-flex align-items-center gap-2">
                          <span className={`rounded-circle bg-${member.variant}`} style={{ width: '6px', height: '6px' }} />
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card>
        </Col>

        {/* CỘT PHẢI: AI Matching và Recent Feedback */}
        <Col lg={4}>
          
          {/* AI Matching Widget */}
          <Card className="border-0 shadow-sm p-4 rounded-4 mb-4 text-white" style={{ backgroundColor: '#064e3b' }}>
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div>
                <h5 className="fw-bold m-0 d-flex align-items-center gap-2" style={{ fontSize: '1.05rem' }}>
                  AI Matching <Badge bg="success" className="bg-opacity-25 text-success border border-success-subtle px-1.5 py-0.5 rounded text-uppercase" style={{ fontSize: '0.62rem' }}>Beta</Badge>
                </h5>
                <p className="text-white-50 small mt-1 mb-3" style={{ fontSize: '0.78rem' }}>Optimized for your project scope</p>
              </div>
              <FaBrain className="fs-4 text-success-subtle opacity-75" style={{ cursor: 'pointer' }} onClick={() => navigate('/ai-matching')} />
            </div>

            {/* Mentor Recommendation 1 */}
            <Card className="border-0 p-3 rounded-3 mb-2 bg-white bg-opacity-10 text-white">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="rounded-circle bg-light text-dark fw-bold d-flex align-items-center justify-content-center small" style={{ width: '28px', height: '28px', fontSize: '10px' }}>RF</div>
                <div>
                  <div className="fw-bold small">Dr. Robert Fox</div>
                  <div className="text-success small fw-medium" style={{ fontSize: '0.7rem' }}>98% Compatibility</div>
                </div>
              </div>
              <div className="d-flex gap-1 mb-3">
                <Badge bg="light" className="bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>AI/ML</Badge>
                <Badge bg="light" className="bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>Logistics</Badge>
              </div>
              <Button 
                variant={requestedMentors.includes('Robert Fox') ? "secondary" : "light"} 
                size="sm" 
                className={`w-100 rounded-2 fw-bold small py-1 ${requestedMentors.includes('Robert Fox') ? 'text-white bg-opacity-50' : 'text-success'}`}
                style={{ fontSize: '0.78rem' }}
                onClick={() => handleToggleMentorRequest('Robert Fox')}
              >
                {requestedMentors.includes('Robert Fox') ? "✓ Requested (Pending)" : "Send Request"}
              </Button>
            </Card>

            {/* Mentor Recommendation 2 */}
            <Card className="border-0 p-3 rounded-3 bg-white bg-opacity-10 text-white">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="rounded-circle bg-light text-dark fw-bold d-flex align-items-center justify-content-center small" style={{ width: '28px', height: '28px', fontSize: '10px' }}>ES</div>
                <div>
                  <div className="fw-bold small">Prof. Elena Sato</div>
                  <div className="text-success small fw-medium" style={{ fontSize: '0.7rem' }}>93% Compatibility</div>
                </div>
              </div>
              <div className="d-flex gap-1 mb-3">
                <Badge bg="light" className="bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>Optimization</Badge>
                <Badge bg="light" className="bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>Big Data</Badge>
              </div>
              <Button 
                variant={requestedMentors.includes('Elena Sato') ? "secondary" : "light"} 
                size="sm" 
                className={`w-100 rounded-2 fw-bold small py-1 ${requestedMentors.includes('Elena Sato') ? 'text-white bg-opacity-50' : 'text-success'}`}
                style={{ fontSize: '0.78rem' }}
                onClick={() => handleToggleMentorRequest('Elena Sato')}
              >
                {requestedMentors.includes('Elena Sato') ? "✓ Requested (Pending)" : "Send Request"}
              </Button>
            </Card>
          </Card>

          {/* Recent Feedback & Activity Log */}
          <Card className="border-0 shadow-sm p-4 rounded-4 bg-white">
            <h5 className="fw-bold text-dark mb-4" style={{ fontSize: '1.05rem' }}>Recent Feedback</h5>
            
            <div className="d-flex gap-3 mb-4 align-items-start">
              <div className="p-2 rounded-3 bg-light text-primary">
                <FaRegCommentDots className="fs-5" />
              </div>
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold small text-dark">Dr. Mentor</span>
                  <span className="text-muted" style={{ fontSize: '0.72rem' }}>2h ago</span>
                </div>
                <p className="text-muted small mt-1 mb-0" style={{ lineHeight: '1.4' }}>
                  "The requirement analysis looks solid. Ensure you define the constraints for the AI model in the Design Phase."
                </p>
              </div>
            </div>

            <div className="d-flex gap-3 align-items-start">
              <div className="p-2 rounded-3 bg-danger-subtle text-danger">
                <BiCalendarExclamation className="fs-5" />
              </div>
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold small text-dark">System Notification</span>
                  <span className="text-muted" style={{ fontSize: '0.72rem' }}>5h ago</span>
                </div>
                <p className="text-muted small mt-1 mb-0" style={{ lineHeight: '1.4' }}>
                  Upcoming deadline: "Design Document Draft" is due in 48 hours.
                </p>
              </div>
            </div>

            <hr className="my-3 text-light-subtle" />
            <div className="text-center">
              <Button variant="link" className="text-decoration-none text-success fw-semibold small p-0" style={{ fontSize: '0.8rem' }} onClick={() => navigate('/milestones')}>
                View All Activity
              </Button>
            </div>
          </Card>
        </Col>
      </Row>

      {/* ================= MODAL 1: THÊM MỚI TASK KANBAN ================= */}
      <Modal show={showTaskModal} onHide={() => setShowTaskModal(false)} centered>
        <Form onSubmit={handleCreateTask}>
          <Modal.Header closeButton className="border-0 pb-0">
            <Modal.Title className="fw-bold text-dark" style={{ fontSize: '1.15rem' }}>Create Project Task</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Task Title *</Form.Label>
              <Form.Control type="text" placeholder="e.g., Design API endpoints" required value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Description</Form.Label>
              <Form.Control as="textarea" rows={2} placeholder="Short summary of implementation steps..." value={newTaskDesc} onChange={(e) => setNewTaskDesc(e.target.value)} />
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-muted">Initial Column</Form.Label>
                  <Form.Select value={newTaskStatus} onChange={(e) => setNewTaskStatus(e.target.value)}>
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-muted">Priority Level</Form.Label>
                  <Form.Select value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value)}>
                    <option value="High">High</option>
                    <option value="Normal">Normal</option>
                    <option value="Low">Low</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0">
            <Button variant="light" size="sm" onClick={() => setShowTaskModal(false)}>Cancel</Button>
            <Button variant="dark" size="sm" type="submit">Add Task</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* ================= MODAL 2: MỜI THÀNH VIÊN NHÓM ================= */}
      <Modal show={showInviteModal} onHide={() => setShowInviteModal(false)} centered>
        <Form onSubmit={handleInviteMember}>
          <Modal.Header closeButton className="border-0 pb-0">
            <Modal.Title className="fw-bold text-dark" style={{ fontSize: '1.15rem' }}><FaUserPlus className="me-2 text-primary" />Invite Team Member</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Full Name *</Form.Label>
              <Form.Control type="text" placeholder="e.g., Nguyen Bao Dat" required value={inviteName} onChange={(e) => setInviteName(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">University Email Address *</Form.Label>
              <Form.Control type="email" placeholder="datnb@university.edu" required value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label className="small fw-bold text-muted">Project Role Assignment</Form.Label>
              <Form.Select value={inviteRole} onChange={(e) => setInviteRole(e.target.value)}>
                <option value="Frontend Engineer">Frontend Engineer</option>
                <option value="Backend Engineer">Backend Engineer</option>
                <option value="Fullstack Developer">Fullstack Developer</option>
                <option value="Quality Assurance (QA)">Quality Assurance (QA)</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0">
            <Button variant="light" size="sm" onClick={() => setShowInviteModal(false)}>Close</Button>
            <Button variant="primary" size="sm" type="submit">Send Invitation</Button>
          </Modal.Footer>
        </Form>
      </Modal>

    </div>
  );
};

export default StudentDashboard;
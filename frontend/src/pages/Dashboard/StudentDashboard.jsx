import { Row, Col, Card, ProgressBar, Badge, Button, Table } from 'react-bootstrap';
import { FaCheckCircle, FaArrowUp, FaPlus, FaBrain, FaRegCommentDots } from 'react-icons/fa';
import { BiCalendarExclamation } from 'react-icons/bi';

const StudentDashboard = () => {
  // Mock data tương ứng theo hình ảnh thiết kế
  const teamMembers = [
    { name: 'Alex Nguyen', role: 'Leader / Frontend', email: 'alex.n@university.edu', tasks: '4 active', status: 'Online', variant: 'success' },
    { name: 'Sarah Chen', role: 'Backend Engineer', email: 's.chen@university.edu', tasks: '2 active', status: 'Away', variant: 'warning' },
    { name: 'Minh Tu', role: 'Data Scientist', email: 'tu.m@university.edu', tasks: '2 active', status: 'Online', variant: 'success' },
  ];

  const projectMilestones = [
    { name: 'Proposal', status: 'completed' },
    { name: 'Requirement', status: 'completed' },
    { name: 'Design', status: 'current' },
    { name: 'Development', status: 'upcoming' },
    { name: 'Testing', status: 'upcoming' },
    { name: 'Final Sub', status: 'upcoming' },
  ];

  return (
    <div className="px-2 py-3" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      
      {/* Header Chào hỏi */}
      <div className="mb-4">
        <h3 className="fw-bold text-dark m-0" style={{ letterSpacing: '-0.5px' }}>Good Evening, Alex</h3>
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
                <h3 className="fw-bold my-1">4/5</h3>
                <span className="text-muted small">1 slot remaining</span>
              </div>
              <Badge bg="primary-subtle" className="text-primary px-2 py-1 rounded-3 fw-normal" style={{ fontSize: '0.72rem' }}>Invite</Badge>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Tiến độ các Giai đoạn (Project Milestones Timeline) */}
      <Card className="border-0 shadow-sm p-4 rounded-4 mb-4 bg-white">
        <h5 className="fw-bold mb-4 text-dark" style={{ fontSize: '1.05rem' }}>Project Milestones</h5>
        <div className="position-relative d-flex justify-content-between align-items-center px-2">
          {/* Đường line chạy ngang phía sau */}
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
              {milestone.status === 'current' && (
                <span className="text-muted d-block" style={{ fontSize: '0.68rem' }}>Current Phase</span>
              )}
              {milestone.status === 'upcoming' && (
                <span className="text-muted d-block" style={{ fontSize: '0.68rem' }}>Upcoming</span>
              )}
              {milestone.status === 'completed' && (
                <span className="text-muted d-block" style={{ fontSize: '0.68rem' }}>Completed</span>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Khối chính bên dưới tách làm 2 cột */}
      <Row className="g-4">
        {/* CỘT TRÁI: Tasks và Team Management */}
        <Col lg={8}>
          
          {/* Project Tasks */}
          <Card className="border-0 shadow-sm p-4 rounded-4 mb-4 bg-white">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold text-dark m-0" style={{ fontSize: '1.05rem' }}>Project Tasks</h5>
              <Button variant="dark" size="sm" className="rounded-3 px-3 py-1.5 d-flex align-items-center gap-1 small">
                <FaPlus size={11} /> New Task
              </Button>
            </div>
            
            <Row className="g-3">
              {/* To Do Column */}
              <Col md={4}>
                <div className="p-2 rounded-3" style={{ backgroundColor: '#fdfdfd' }}>
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="rounded-circle bg-secondary d-inline-block" style={{ width: '7px', height: '7px' }} />
                    <span className="fw-bold text-secondary small text-uppercase">To Do</span>
                    <Badge bg="light" className="text-dark border rounded-pill ms-auto">2</Badge>
                  </div>
                  <Card className="border border-light-subtle shadow-xs p-3 rounded-3 mb-2 bg-white">
                    <h6 className="fw-bold mb-2 small text-dark">Database Schema Review</h6>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <div className="d-flex -space-x-1">
                        <span className="rounded-circle bg-success-subtle border border-white text-success small d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px', fontSize: '10px' }}>AN</span>
                        <span className="rounded-circle bg-info-subtle border border-white text-info small d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px', fontSize: '10px' }}>SC</span>
                      </div>
                      <Badge bg="danger-subtle" className="text-danger border-0 font-monospace small">High</Badge>
                    </div>
                  </Card>
                </div>
              </Col>

              {/* In Progress Column */}
              <Col md={4}>
                <div className="p-2 rounded-3">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="rounded-circle bg-primary d-inline-block" style={{ width: '7px', height: '7px' }} />
                    <span className="fw-bold text-primary small text-uppercase">In Progress</span>
                    <Badge bg="primary-subtle" className="text-primary rounded-pill ms-auto">1</Badge>
                  </div>
                  <Card className="border border-light-subtle shadow-xs p-3 rounded-3 mb-2 bg-white" style={{ borderLeft: '3px solid #0d6efd' }}>
                    <h6 className="fw-bold mb-1 small text-dark">UI Component Library</h6>
                    <p className="text-muted m-0 small" style={{ fontSize: '0.72rem' }}>Implementing design system...</p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="rounded-circle bg-success-subtle text-success small d-flex align-items-center justify-content-center" style={{ width: '24px', height: '24px', fontSize: '10px' }}>AN</span>
                      <Badge bg="light" className="text-secondary border small">Normal</Badge>
                    </div>
                  </Card>
                </div>
              </Col>

              {/* Completed Column */}
              <Col md={4}>
                <div className="p-2 rounded-3">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="rounded-circle bg-success d-inline-block" style={{ width: '7px', height: '7px' }} />
                    <span className="fw-bold text-success small text-uppercase">Completed</span>
                    <Badge bg="success-subtle" className="text-success rounded-pill ms-auto">8</Badge>
                  </div>
                  <Card className="border border-light-subtle shadow-xs p-3 rounded-3 mb-2 bg-white opacity-75">
                    <h6 className="fw-bold mb-1 small text-decoration-line-through text-muted">Topic Approval</h6>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="text-success small"><FaCheckCircle className="me-1" /> SD&F</span>
                      <Badge bg="light" className="text-muted border small">Done</Badge>
                    </div>
                  </Card>
                </div>
              </Col>
            </Row>
          </Card>

          {/* Team Management */}
          <Card className="border-0 shadow-sm p-4 rounded-4 bg-white">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-dark m-0" style={{ fontSize: '1.05rem' }}>Team Management</h5>
              <Button variant="outline-primary" size="sm" className="rounded-3 px-3 py-1 small">Invite Member</Button>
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
                        <span className="d-flex align-items-center gap-1.5">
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
              <FaBrain className="fs-4 text-success-subtle opacity-75" />
            </div>

            {/* Mentor Recommendation Item 1 */}
            <Card className="border-0 p-3 rounded-3 mb-2 bg-white bg-opacity-10 text-white">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="rounded-circle bg-light text-dark fw-bold d-flex align-items-center justify-content-center small" style={{ width: '28px', height: '28px', fontSize: '10px' }}>RF</div>
                <div>
                  <div className="fw-bold small">Dr. Robert Fox</div>
                  <div className="text-success small fw-medium" style={{ fontSize: '0.7rem' }}>98% Compatibility</div>
                </div>
              </div>
              <div className="d-flex gap-1 mb-3">
                <Badge bg="light" className="text-dark bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>AI/ML</Badge>
                <Badge bg="light" className="text-dark bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>Logistics</Badge>
              </div>
              <Button variant="light" size="sm" className="w-100 rounded-2 text-success fw-bold small py-1" style={{ fontSize: '0.78rem' }}>Send Request</Button>
            </Card>

            {/* Mentor Recommendation Item 2 */}
            <Card className="border-0 p-3 rounded-3 bg-white bg-opacity-10 text-white">
              <div className="d-flex align-items-center gap-2 mb-2">
                <div className="rounded-circle bg-light text-dark fw-bold d-flex align-items-center justify-content-center small" style={{ width: '28px', height: '28px', fontSize: '10px' }}>ES</div>
                <div>
                  <div className="fw-bold small">Prof. Elena Sato</div>
                  <div className="text-success small fw-medium" style={{ fontSize: '0.7rem' }}>93% Compatibility</div>
                </div>
              </div>
              <div className="d-flex gap-1 mb-3">
                <Badge bg="light" className="text-dark bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>Optimization</Badge>
                <Badge bg="light" className="text-dark bg-opacity-20 text-white border-0 font-monospace" style={{ fontSize: '0.68rem' }}>Big Data</Badge>
              </div>
              <Button variant="light" size="sm" className="w-100 rounded-2 text-success fw-bold small py-1" style={{ fontSize: '0.78rem' }}>Send Request</Button>
            </Card>
          </Card>

          {/* Recent Feedback */}
          <Card className="border-0 shadow-sm p-4 rounded-4 bg-white">
            <h5 className="fw-bold text-dark mb-4" style={{ fontSize: '1.05rem' }}>Recent Feedback</h5>
            
            {/* Feedback item 1 */}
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

            {/* Feedback item 2 */}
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
                  Upcoming deadline: "Design Document Draft" is due in 48 hours. Ensure all team members have contributed.
                </p>
              </div>
            </div>

            <hr className="my-3 text-light-subtle" />
            <div className="text-center">
              <Button variant="link" className="text-decoration-none text-success fw-semibold small p-0" style={{ fontSize: '0.8rem' }}>
                View All Activity
              </Button>
            </div>
          </Card>

        </Col>
      </Row>
    </div>
  );
};

export default StudentDashboard;
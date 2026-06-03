import React from 'react';
import { Row, Col, Button, Badge, ProgressBar, Table } from 'react-bootstrap';
import { 
  FaUsers, FaClipboardList, FaUserPlus, FaChartLine, 
  FaDownload, FaPlus, FaExclamationTriangle, FaCalendarAlt,
  FaCheck, FaTimes, FaExternalLinkAlt
} from 'react-icons/fa';

const MentorDashboard = () => {
  // Mock dữ liệu bám sát theo thiết kế image_d9ce7b.png
  const reviewQueue = [
    { group: 'SE1701 - Fleet Management', task: 'System Architecture Doc', date: 'Oct 12, 2024', status: 'Overdue', variant: 'danger' },
    { group: 'AI1604 - NLP Chatbot', task: 'Midterm Report', date: 'Oct 14, 2024', status: 'Pending', variant: 'warning' },
    { group: 'IA1501 - Data Warehouse', task: 'Schema Design', date: 'Oct 15, 2024', status: 'Pending', variant: 'warning' },
    { group: 'SE1704 - Mobile POS', task: 'Requirements Spec', date: 'Oct 10, 2024', status: 'Graded', variant: 'success' },
  ];

  const groupProgress = [
    { id: 'SE1701', name: 'Fleet Management', value: 85, variant: 'success' },
    { id: 'AI1604', name: 'NLP Chatbot', value: 62, variant: 'info' },
    { id: 'SE1703', name: 'E-Commerce API', value: 43, variant: 'danger', alert: 'Action Required' },
    { id: 'IA1501', name: 'Data Warehouse', value: 75, variant: 'success' },
  ];

  return (
    <div className="px-1 py-2" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      
      {/* 1. Header Title Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark m-0" style={{ letterSpacing: '-0.5px' }}>Dashboard</h3>
          <p className="text-muted small m-0 mt-1" style={{ fontSize: '0.82rem' }}>Overview of your mentor activities for Fall 2024.</p>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" className="bg-white text-dark border-light shadow-sm px-3 py-2 rounded-3 small fw-semibold d-flex align-items-center gap-2" style={{ fontSize: '0.82rem' }}>
            <FaDownload size={12} className="text-secondary" /> Export Report
          </Button>
          <Button className="border-0 px-3 py-2 rounded-3 small fw-bold d-flex align-items-center gap-2 shadow-sm" style={{ backgroundColor: '#103d2b', fontSize: '0.82rem' }}>
            <FaPlus size={12} /> New Announcement
          </Button>
        </div>
      </div>

      {/* 2. Top Content: 4 KPI Cards Grid + Risk Monitor Panel */}
      <Row className="g-3 mb-4">
        {/* Left Side: 2x2 Grid cho KPIs */}
        <Col lg={8}>
          <Row className="g-3 h-100">
            <Col sm={6}>
              <div className="bg-white p-4 rounded-4 shadow-sm border border-light d-flex flex-column justify-content-between h-100">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="text-secondary small fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Assigned Groups</span>
                  <div className="p-2 rounded-3 bg-light"><FaUsers className="text-success" /></div>
                </div>
                <h1 className="fw-bold m-0 text-dark">12</h1>
              </div>
            </Col>
            <Col sm={6}>
              <div className="bg-white p-4 rounded-4 shadow-sm border border-light d-flex flex-column justify-content-between h-100">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="text-secondary small fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Pending Reviews</span>
                  <Badge bg="danger" className="bg-opacity-10 text-danger px-2 py-1 rounded-2" style={{ fontSize: '0.65rem' }}>High Priority</Badge>
                </div>
                <h1 className="fw-bold m-0 text-dark">5</h1>
              </div>
            </Col>
            <Col sm={6}>
              <div className="bg-white p-4 rounded-4 shadow-sm border border-light d-flex flex-column justify-content-between h-100">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="text-secondary small fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Mentor Requests</span>
                  <Badge bg="info" className="bg-opacity-10 text-info px-2 py-1 rounded-2" style={{ fontSize: '0.65rem' }}>2 New</Badge>
                </div>
                <h1 className="fw-bold m-0 text-dark">3</h1>
              </div>
            </Col>
            <Col sm={6}>
              <div className="bg-white p-4 rounded-4 shadow-sm border border-light d-flex flex-column justify-content-between h-100">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="text-secondary small fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Avg Progress</span>
                  <div className="p-2 rounded-3 bg-light"><FaChartLine className="text-primary" /></div>
                </div>
                <div>
                  <h1 className="fw-bold m-0 text-dark mb-2">68%</h1>
                  <ProgressBar now={68} variant="success" style={{ height: '6px' }} className="rounded-pill" />
                </div>
              </div>
            </Col>
          </Row>
        </Col>

        {/* Right Side: Risk Monitor Widget */}
        <Col lg={4}>
          <div className="bg-white p-4 rounded-4 shadow-sm border border-light h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold m-0 text-dark d-flex align-items-center gap-2">
                  <FaExclamationTriangle className="text-danger" size={14} /> Risk Monitor
                </h6>
                <span className="text-muted text-opacity-75" style={{ fontSize: '1.2rem', lineHeight: '0' }}>•••</span>
              </div>
              <p className="text-muted small mb-3">3 Groups flagged with low activity</p>
              
              <div className="d-flex flex-column gap-2.5">
                <div className="p-3 rounded-3 bg-light bg-opacity-70 border-start border-4 border-danger d-flex justify-content-between align-items-center">
                  <div>
                    <span className="fw-bold d-block text-dark small">SE1703 - E-Commerce API</span>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>Last active: 6 days ago</small>
                  </div>
                  <Badge bg="danger" className="rounded-2 px-2 py-1" style={{ fontSize: '0.7rem' }}>High Risk</Badge>
                </div>
                <div className="p-3 rounded-3 bg-light bg-opacity-70 border-start border-4 border-warning d-flex justify-content-between align-items-center">
                  <div>
                    <span className="fw-bold d-block text-dark small">AI1601 - Vision Model</span>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>Last active: 4 days ago</small>
                  </div>
                  <Badge bg="warning" className="text-dark rounded-2 px-2 py-1" style={{ fontSize: '0.7rem' }}>Medium Risk</Badge>
                </div>
              </div>
            </div>

            <div className="text-center mt-3 pt-2 border-top border-light">
              <Button variant="link" className="text-decoration-none text-success p-0 fw-bold small d-flex align-items-center justify-content-center gap-1 w-100">
                View All Risk Reports <FaExternalLinkAlt size={10} />
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* 3. Middle Content: Review & Grading Queue + Milestone Schedule */}
      <Row className="g-3 mb-4">
        {/* Left: Review & Grading Queue */}
        <Col lg={8}>
          <div className="bg-white p-4 rounded-4 shadow-sm border border-light h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold m-0 text-dark">Review & Grading Queue</h6>
              <Badge bg="danger" className="bg-opacity-10 text-danger px-2 py-1 rounded-2 fw-bold" style={{ fontSize: '0.72rem' }}>3 Common</Badge>
            </div>
            
            <Table responsive borderless className="align-middle mb-0 text-dark" style={{ fontSize: '0.85rem' }}>
              <thead>
                <tr className="border-bottom border-light text-muted small text-uppercase">
                  <th className="py-2.5 ps-0">Group Name</th>
                  <th className="py-2.5">Submission</th>
                  <th className="py-2.5">Submission Date</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-end pe-0">Action</th>
                </tr>
              </thead>
              <tbody>
                {reviewQueue.map((item, idx) => (
                  <tr key={idx} className="border-bottom border-light border-opacity-50">
                    <td className="py-3 ps-0 fw-semibold">{item.group}</td>
                    <td className="py-3 text-secondary">{item.task}</td>
                    <td className="py-3 text-secondary">{item.date}</td>
                    <td className="py-3">
                      <Badge bg={item.variant} className={`bg-opacity-10 text-${item.variant} rounded-2 px-2 py-1`} style={{ fontSize: '0.72rem' }}>
                        ● {item.status}
                      </Badge>
                    </td>
                    <td className="py-3 text-end pe-0">
                      <Button variant={item.status === 'Graded' ? 'outline-secondary' : 'outline-success'} className="px-3 py-1 rounded-2 fw-semibold small" style={{ fontSize: '0.75rem' }}>
                        {item.status === 'Graded' ? 'View' : 'Review'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Col>

        {/* Right: Milestone Schedule Timelines */}
        <Col lg={4} id="milestones">
          <div className="bg-white p-4 rounded-4 shadow-sm border border-light h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h6 className="fw-bold m-0 text-dark">Milestone Schedule</h6>
              <FaCalendarAlt className="text-secondary opacity-50" size={14} />
            </div>

            <div className="position-relative ps-3 border-start border-light border-2 d-flex flex-column gap-4" style={{ marginLeft: '8px' }}>
              <div className="position-relative">
                <div className="position-absolute rounded-circle bg-danger" style={{ width: '10px', height: '10px', left: '-22px', top: '5px' }}></div>
                <span className="text-danger fw-bold small d-block mb-0.5">Today, Oct 15</span>
                <span className="fw-bold text-dark d-block small">Midterm Report Reviews Due</span>
                <small className="text-muted" style={{ fontSize: '0.75rem' }}>3 groups remaining</small>
              </div>
              
              <div className="position-relative">
                <div className="position-absolute rounded-circle bg-success" style={{ width: '10px', height: '10px', left: '-22px', top: '5px' }}></div>
                <span className="text-success fw-bold small d-block mb-0.5">Oct 20, 2024</span>
                <span className="fw-bold text-dark d-block small">Final Defense Scheduling</span>
                <small className="text-muted" style={{ fontSize: '0.75rem' }}>Submit committee preferences</small>
              </div>

              <div className="position-relative">
                <div className="position-absolute rounded-circle bg-secondary opacity-50" style={{ width: '10px', height: '10px', left: '-22px', top: '5px' }}></div>
                <span className="text-muted fw-bold small d-block mb-0.5">Nov 05, 2024</span>
                <span className="fw-bold text-dark d-block small">Final Project Submission</span>
                <small className="text-muted" style={{ fontSize: '0.75rem' }}>All code & docs due</small>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* 4. Bottom Content: Mentor Requests Cards + Supervised Groups Progress Bars */}
      <Row className="g-3">
        {/* Left: Mentor Requests Widget */}
        <Col lg={5}>
          <div className="bg-white p-4 rounded-4 shadow-sm border border-light h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold m-0 text-dark">Mentor Requests</h6>
                <Badge bg="success" className="bg-opacity-10 text-success px-2 py-1 rounded-2" style={{ fontSize: '0.72rem' }}>Incoming</Badge>
              </div>

              <div className="p-3 border border-light rounded-3 bg-light bg-opacity-50 mb-2.5 position-relative">
                <span className="fw-bold text-dark small d-block mb-0.5">Team Nexus - IoT Smart Home</span>
                <span className="text-muted d-block mb-2" style={{ fontSize: '0.75rem' }}>Members: 4 | CS Major</span>
                <div className="bg-white p-2 rounded border border-light mb-3 italic text-secondary" style={{ fontSize: '0.78rem', fontStyle: 'italic' }}>
                  "We are building a decentralized smart home hub and would love your expertise in distributed systems..."
                </div>
                <div className="d-flex gap-2">
                  <Button size="sm" className="border-0 px-3 py-1.5 rounded-2 fw-bold text-white small flex-grow-1" style={{ backgroundColor: '#103d2b', fontSize: '0.75rem' }}>Accept</Button>
                  <Button size="sm" variant="outline-secondary" className="px-3 py-1.5 rounded-2 fw-medium small bg-white text-dark" style={{ fontSize: '0.75rem' }}>Decline</Button>
                </div>
              </div>

              <div className="p-3 border border-light rounded-3 bg-light bg-opacity-30 d-flex justify-content-between align-items-center">
                <div>
                  <span className="fw-bold text-dark small d-block">Team Apex - FinTech App</span>
                  <small className="text-muted" style={{ fontSize: '0.75rem' }}>Members: 3 | SE Major</small>
                </div>
                <div className="d-flex gap-1.5">
                  <Button variant="light" size="sm" className="rounded-circle p-1.5 d-flex align-items-center justify-content-center text-success"><FaCheck size={10} /></Button>
                  <Button variant="light" size="sm" className="rounded-circle p-1.5 d-flex align-items-center justify-content-center text-danger"><FaTimes size={10} /></Button>
                </div>
              </div>
            </div>

            <div className="text-center mt-3 pt-2 border-top border-light">
              <Button variant="link" className="text-decoration-none text-success p-0 fw-bold small w-100" style={{ fontSize: '0.8rem' }}>
                View All Requests
              </Button>
            </div>
          </div>
        </Col>

        {/* Right: Supervised Groups Progress list */}
        <Col lg={7}>
          <div className="bg-white p-4 rounded-4 shadow-sm border border-light h-100">
            <h6 className="fw-bold text-dark mb-4">Supervised Groups Progress</h6>
            <div className="d-flex flex-column gap-3.5">
              {groupProgress.map((group, idx) => (
                <div key={idx}>
                  <div className="d-flex justify-content-between align-items-center mb-1.5" style={{ fontSize: '0.82rem' }}>
                    <span className="fw-semibold text-dark">{group.id} - {group.name}</span>
                    <div className="d-flex align-items-center gap-2">
                      {group.alert && <span className="text-danger fw-bold" style={{ fontSize: '0.72rem' }}>⚠️ {group.alert}</span>}
                      <span className="fw-bold text-secondary">{group.value}%</span>
                    </div>
                  </div>
                  <ProgressBar now={group.value} variant={group.variant} style={{ height: '7px' }} className="rounded-pill" />
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>

    </div>
  );
};

export default MentorDashboard;
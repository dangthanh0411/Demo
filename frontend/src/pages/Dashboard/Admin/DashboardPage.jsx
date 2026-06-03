import React from 'react';
import { Row, Col, Form, Button } from 'react-bootstrap';
import { FaUserGraduate, FaUsers, FaFolderOpen, FaIdCard, FaDownload } from 'react-icons/fa';
import StatCard from '../../../components/dashboard/StatCard';
import ProjectStatusChart from '../../../components/dashboard/ProjectStatusChart';
import GroupProgressChart from '../../../components/dashboard/GroupProgressChart';
import RecentProjectsTable from '../../../components/dashboard/RecentProjectsTable';

// ==========================================
// 1. IMPORT AUTH CONTEXT & CÁC DASHBOARD PHÂN QUYỀN
// ==========================================
import { useAuth } from '../../../auth/AuthContext';
import StudentDashboard from '../Student/StudentDashboard';
import MentorDashboard from '../Mentor/MentorDashboard'; // <-- Thêm dòng này để import giao diện Mentor

const DashboardPage = () => {
  // ==========================================
  // 2. KIỂM TRA QUYỀN (ROLE) CỦA USER ĐĂNG NHẬP
  // ==========================================
  const auth = useAuth();
  const userRole = auth?.user?.role;

  // Nếu là học sinh, render giao diện StudentDashboard và dừng tại đây
  if (userRole === 'Student') {
    return <StudentDashboard />;
  }

  // Nếu là Giảng viên hướng dẫn, render giao diện MentorDashboard và dừng tại đây
  if (userRole === 'Mentor') {
    return <MentorDashboard />; // <-- Thêm luồng chặn và render cho Mentor ở đây
  }

  // ==========================================
  // GIỮ NGUYÊN TOÀN BỘ LOGIC VÀ GIAO DIỆN OVERVIEW CŨ (Cho Admin / Staff)
  // ==========================================
  const pieChartData = [
    { name: 'In Progress', value: 170, percentage: 60 },
    { name: 'Completed', value: 71, percentage: 25 },
    { name: 'On Hold', value: 43, percentage: 15 },
  ];

  const groupProgressData = [
    { id: 'SE1701', name: 'Capstone', progress: 85 },
    { id: 'AI1604', name: 'Machine Learning', progress: 62 },
    { id: 'IB1502', name: 'Business Plan', progress: 90 },
    { id: 'GD1705', name: 'Game Design', progress: 45 },
  ];

  const recentProjectsData = [
    { projectName: 'SmartTeam PIMS', groupId: 'SE1701', mentorInitials: 'DS', mentorName: 'Dr. Smith', status: 'In Progress', progress: 85, lastUpdated: 'Oct 24, 2024' },
    { projectName: 'EcoTrack Mobile', groupId: 'SE1704', mentorInitials: 'PJ', mentorName: 'Prof. Johnson', status: 'Completed', progress: 100, lastUpdated: 'Oct 22, 2024' },
    { projectName: 'EduChain Ledger', groupId: 'IA1501', mentorInitials: 'LT', mentorName: 'Le Thi Binh', status: 'On Hold', progress: 30, lastUpdated: 'Oct 20, 2024' },
  ];

  return (
    <div className="px-1 py-2">
      {/* Title Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark m-0" style={{ letterSpacing: '-0.5px' }}>Dashboard Overview</h3>
          <p className="text-muted small m-0 mt-1" style={{ fontSize: '0.82rem' }}>Monitor academic project progress and group statuses.</p>
        </div>
        <Button variant="outline-secondary" className="bg-white text-dark border-opacity-50 px-3 py-2 rounded-3 fw-semibold small d-flex align-items-center gap-2 shadow-sm" style={{ fontSize: '0.82rem' }}>
          <FaDownload size={12} className="text-secondary" /> Export Report
        </Button>
      </div>

      {/* Filter Row Panel */}
      <div className="bg-white p-3.5 rounded-4 shadow-sm mb-4 border border-light">
        <Row className="g-3 align-items-end">
          <Col lg={3} md={6}>
            <Form.Label className="text-secondary small fw-bold mb-1.5" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Semester</Form.Label>
            <Form.Select className="bg-light bg-opacity-50 border-0 shadow-none py-2 px-3 rounded-3 text-dark fw-medium" style={{ fontSize: '0.85rem', height: '40px' }}>
              <option>Fall 2024</option>
              <option>Summer 2024</option>
            </Form.Select>
          </Col>
          <Col lg={3} md={6}>
            <Form.Label className="text-secondary small fw-bold mb-1.5" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Mentor</Form.Label>
            <Form.Select className="bg-light bg-opacity-50 border-0 shadow-none py-2 px-3 rounded-3 text-dark fw-medium" style={{ fontSize: '0.85rem', height: '40px' }}>
              <option>All Mentors</option>
            </Form.Select>
          </Col>
          <Col lg={3} md={6}>
            <Form.Label className="text-secondary small fw-bold mb-1.5" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Status</Form.Label>
            <Form.Select className="bg-light bg-opacity-50 border-0 shadow-none py-2 px-3 rounded-3 text-dark fw-medium" style={{ fontSize: '0.85rem', height: '40px' }}>
              <option>All Status</option>
            </Form.Select>
          </Col>
          <Col lg={3} md={6}>
            <Button className="w-100 py-2 rounded-3 border-0 fw-bold shadow-sm d-flex align-items-center justify-content-center" 
                    style={{ backgroundColor: '#103d2b', fontSize: '#0.85rem', height: '40px', letterSpacing: '0.2px' }}>
              Apply Filter
            </Button>
          </Col>
        </Row>
      </div>

      {/* KPI Cards Grid */}
      <Row className="g-3 mb-4">
        <Col sm={6} xl={3}>
          <StatCard title="Total Students" value="1,248" subtext="12% from last semester" icon={FaUserGraduate} trendUp={true} />
        </Col>
        <Col sm={6} xl={3}>
          <StatCard title="Total Groups" value="312" subtext="5% from last semester" icon={FaUsers} trendUp={true} />
        </Col>
        <Col sm={6} xl={3}>
          <StatCard title="Active Projects" value="284" subtext="Stable across terms" icon={FaFolderOpen} trendUp={false} />
        </Col>
        <Col sm={6} xl={3}>
          <StatCard title="Mentors" value="86" subtext="2 new additions" icon={FaIdCard} trendUp={true} />
        </Col>
      </Row>

      {/* Charts Section */}
      <Row className="g-3 mb-2">
        <Col xl={4} lg={5}>
          <ProjectStatusChart data={pieChartData} />
        </Col>
        <Col xl={8} lg={7}>
          <GroupProgressChart data={groupProgressData} />
        </Col>
      </Row>

      {/* Table Data */}
      <RecentProjectsTable projects={recentProjectsData} />
    </div>
  );
};

export default DashboardPage;
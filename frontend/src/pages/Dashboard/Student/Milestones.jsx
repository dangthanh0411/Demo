// src/pages/Dashboard/Student/Milestones.jsx
import React, { useState } from 'react';

const Milestones = () => {
  // Mock dữ liệu tiến độ tổng thể của kỳ học
  const [overallProgress] = useState({
    currentMilestone: 'Milestone 3: Midterm Defense',
    daysLeft: 12,
    totalMilestones: 5,
    completedCount: 2
  });

  // Mock danh sách chi tiết 5 mốc thời gian (Milestones) chuẩn Capstone Project
  const [milestonesList] = useState([
    {
      id: 1,
      title: 'Milestone 1: Topic Selection & Proposal',
      duration: 'Tuần 1 - Tuần 3',
      deadline: '15/05/2026',
      status: 'Completed',
      description: 'Đăng ký thành viên nhóm, lựa chọn đề tài "Smart Parking System", viết bản đề xuất giải pháp (Proposal) và bảo vệ trước Mentor để chốt đề tài.',
      deliverables: ['Danh sách nhóm & phân chia Role', 'Slide & File Word Proposal']
    },
    {
      id: 2,
      title: 'Milestone 2: Requirements Specification (SRS) & Design',
      duration: 'Tuần 4 - Tuần 7',
      deadline: '02/06/2026',
      status: 'Completed',
      description: 'Phân tích và đặc tả yêu cầu phần mềm (SRS). Thiết kế kiến trúc hệ thống, sơ đồ Database (ERD), thiết kế giao diện Mockup/Figma UI.',
      deliverables: ['Tài liệu SRS v1.0', 'Link Figma Design', 'Sơ đồ Database (SQL Script)']
    },
    {
      id: 3,
      title: 'Milestone 3: Midterm Defense (Bảo vệ tiến độ)',
      duration: 'Tuần 8 - Tuần 10',
      deadline: '16/06/2026',
      status: 'In Progress',
      description: 'Hoàn thiện tối thiểu 40% - 50% tính năng cốt lõi (Core Functions) của phần mềm (giao diện Front-end cơ bản và các API Auth, CRUD chính). Bảo vệ trước Hội đồng để lấy điểm giữa kỳ.',
      deliverables: ['Source code Github (Midterm-Release)', 'Tài liệu báo cáo tiến độ', 'Slide thuyết trình giữa kỳ']
    },
    {
      id: 4,
      title: 'Milestone 4: Full Deployment & Testing',
      duration: 'Tuần 11 - Tuần 13',
      deadline: '05/07/2026',
      status: 'Pending',
      description: 'Tích hợp toàn bộ hệ thống phần mềm, triển khai module AI (Nhận diện biển số), hoàn thiện Front-end kết nối Back-end. Thực hiện Unit Test và Integration Test.',
      deliverables: ['Full Source code', 'Tài liệu hướng dẫn cài đặt', 'Kịch bản kiểm thử (Test Cases)']
    },
    {
      id: 5,
      title: 'Milestone 5: Final Defense (Bảo vệ tốt nghiệp)',
      duration: 'Tuần 14 - Tuần 15',
      deadline: '20/07/2026',
      status: 'Pending',
      description: 'Tổng duyệt toàn bộ hệ thống, sửa lỗi (Bug fixing). Hoàn thiện quyển báo cáo Capstone Project cuối cùng và tiến hành demo, phản biện trước Hội đồng tốt nghiệp.',
      deliverables: ['Quyển báo cáo hoàn chỉnh (Bản cứng & PDF)', 'Slide thuyết trình', 'Video Demo hệ thống (3-5 phút)']
    }
  ]);

  // Helper render Badge trạng thái giai đoạn
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <span className="badge bg-success-light text-success rounded-pill px-3 py-1.5 smallfw-bold">✓ Đã hoàn thành</span>;
      case 'In Progress':
        return <span className="badge bg-primary-light text-primary rounded-pill px-3 py-1.5 animated-pulse">⚡ Đang thực hiện</span>;
      case 'Pending':
        return <span className="badge bg-light text-secondary border rounded-pill px-3 py-1.5">⏰ Chưa đến hạn</span>;
      default:
        return <span className="badge bg-secondary rounded-pill px-3 py-1.5">{status}</span>;
    }
  };

  return (
    <div className="container-fluid">
      {/* Tiêu đề trang */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark mb-1">Mốc thời gian dự án (Milestones)</h2>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item"><a href="/dashboard" className="text-decoration-none">Dashboard</a></li>
            <li className="breadcrumb-item active" aria-current="page">Milestones</li>
          </ol>
        </nav>
      </div>

      {/* BANNER TỔNG QUAN TIẾN ĐỘ */}
      <div className="card border-0 shadow-sm mb-4 text-white" style={{ borderRadius: '12px', background: 'linear-gradient(135deg, #198754 0%, #0f5132 100%)' }}>
        <div className="card-body p-4">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h5 className="fw-bold mb-1">Giai đoạn hiện tại của nhóm:</h5>
              <h3 className="fw-extrabold text-warning mb-2">{overallProgress.currentMilestone}</h3>
              <p className="mb-0 text-white-50 small">
                Nhóm bạn đã hoàn thành <strong className="text-white">{overallProgress.completedCount}/{overallProgress.totalMilestones}</strong> giai đoạn. Hãy chú ý thời gian nộp bài!
              </p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <div className="bg-white bg-opacity-10 rounded p-3 d-inline-block text-center border border-white border-opacity-10">
                <span className="d-block text-white-50 small">Thời gian còn lại</span>
                <span className="fs-2 fw-bold text-warning">{overallProgress.daysLeft}</span> <span className="small">ngày</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DANH SÁCH TIMELINE MILESTONES */}
      <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
        <div className="card-body p-4">
          <h5 className="card-title fw-bold text-dark mb-4">Lộ trình học phần (Timeline)</h5>

          {/* Trục Timeline đứng */}
          <div className="position-relative ps-4 border-start border-2 border-light" style={{ marginLeft: '15px' }}>
            {milestonesList.map((milestone, index) => {
              // Định nghĩa màu sắc của chấm tròn dựa trên trạng thái
              let dotColor = '#6c757d'; // Trạng thái mặc định (Chưa đến)
              let borderStyle = '1px solid #dee2e6';
              if (milestone.status === 'Completed') dotColor = '#198754';
              if (milestone.status === 'In Progress') dotColor = '#0d6efd';

              return (
                <div key={milestone.id} className="position-relative mb-5">
                  {/* Chấm tròn mốc thời gian trên trục đứng */}
                  <span 
                    className="position-absolute rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                    style={{
                      width: '24px',
                      height: '24px',
                      left: '-37px',
                      top: '2px',
                      backgroundColor: '#fff',
                      border: `3px solid ${dotColor}`,
                      zIndex: 2
                    }}
                  >
                    {milestone.status === 'Completed' && <span className="rounded-circle bg-success" style={{width: '8px', height: '8px'}}></span>}
                    {milestone.status === 'In Progress' && <span className="rounded-circle bg-primary spinner-grow spinner-grow-sm" style={{width: '8px', height: '8px'}}></span>}
                  </span>

                  {/* Thẻ Card chi tiết của từng mốc */}
                  <div 
                    className={`card border-0 shadow-sm rounded-lg p-3 ${milestone.status === 'In Progress' ? 'border-start border-primary border-4' : ''}`}
                    style={{ backgroundColor: milestone.status === 'Completed' ? '#fcfdfe' : '#ffffff', border: '1px solid #f1f3f5' }}
                  >
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
                      <div>
                        <h5 className={`fw-bold mb-1 ${milestone.status === 'Completed' ? 'text-secondary text-decoration-line-through' : 'text-dark'}`}>
                          {milestone.title}
                        </h5>
                        <div className="text-muted small">
                          <i className="bi bi-calendar-range me-1"></i> {milestone.duration} | <strong className="text-danger">Hạn nộp: {milestone.deadline}</strong>
                        </div>
                      </div>
                      <div>
                        {renderStatusBadge(milestone.status)}
                      </div>
                    </div>

                    <p className="text-secondary small mb-3 mt-2">{milestone.description}</p>

                    {/* Danh sách các sản phẩm/tài liệu cần bàn giao */}
                    <div className="bg-light p-3 rounded">
                      <h6 className="fw-bold text-dark small mb-2"><i className="bi bi-box-seam me-1"></i> Sản phẩm yêu cầu bàn giao (Deliverables):</h6>
                      <ul className="mb-0 ps-3 text-secondary small">
                        {milestone.deliverables.map((item, idx) => (
                          <li key={idx} className="mb-1">{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Nút hành động nhanh điều hướng tới nơi nộp bài */}
                    {milestone.status === 'In Progress' && (
                      <div className="text-end mt-3">
                        <a href="/submissions" className="btn btn-primary btn-sm px-4 fw-semibold py-1.5 rounded">
                          Nộp sản phẩm ngay <i className="bi bi-arrow-right-short"></i>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Milestones;
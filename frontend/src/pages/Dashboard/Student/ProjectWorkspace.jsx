// src/pages/Dashboard/Student/ProjectWorkspace.jsx
import React, { useState } from 'react';

const ProjectWorkspace = () => {
  // 1. Mock dữ liệu tiến độ & liên kết dự án
  const [projectLinks, setProjectLinks] = useState({
    title: 'Hệ thống Quản lý Bãi xe Thông minh (Smart Parking System)',
    progress: 45, // % Tiến độ
    github: 'https://github.com/datnb/smart-parking-system',
    jira: 'https://jira.fpt.edu.vn/browse/SEP490-G7',
    figma: 'https://www.figma.com/file/smart-parking-ui',
    docs: 'https://docs.google.com/document/d/workspace-g7'
  });

  // 2. Mock danh sách Tasks (Công việc) của các thành viên
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Thiết kế Database (Thực thể & Quan hệ)', assignee: 'Nguyễn Bảo Đạt', priority: 'Cao', status: 'Done', deadline: '28/05/2026' },
    { id: 2, title: 'Cấu hình Spring Security & JWT Auth', assignee: 'Nguyễn Bảo Đạt', priority: 'Cao', status: 'In Progress', deadline: '10/06/2026' },
    { id: 3, title: 'Xây dựng giao diện Dashboard bằng ReactJS', assignee: 'Lê Văn Bình', priority: 'Trung bình', status: 'In Progress', deadline: '12/06/2026' },
    { id: 4, title: 'Lập trình Module nhận diện biển số (AI/ML)', assignee: 'Hoàng Văn Minh', priority: 'Cao', status: 'To Do', deadline: '18/06/2026' },
    { id: 5, title: 'Viết tài liệu đặc tả SRS (Software Requirements)', assignee: 'Phạm Thị Thảo', priority: 'Thấp', status: 'Done', deadline: '01/06/2026' },
  ]);

  // 3. Mock lịch họp (Meetings) với Mentor
  const [meetings] = useState([
    { id: 101, title: 'Họp Sprint 1 - Khảo sát & Chốt kiến trúc', date: '05/06/2026', time: '14:00 - 15:30', type: 'Online (Google Meet)', status: 'Sắp diễn ra' },
    { id: 102, title: 'Họp Định kỳ Tuần 3 - Báo cáo SRS', date: '29/05/2026', time: '09:00 - 11:00', type: 'Offline (Phòng 302R)', status: 'Đã kết thúc' },
  ]);

  // Xử lý thay đổi nhanh link GitHub (Demo chỉnh sửa)
  const handleUpdateRepo = () => {
    const newRepo = prompt('Nhập đường dẫn GitHub mới:', projectLinks.github);
    if (newRepo) {
      setProjectLinks({ ...projectLinks, github: newRepo });
    }
  };

  // Helper render Badge cho trạng thái công việc
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'To Do': return <span className="badge bg-secondary rounded-pill px-2.5 py-1">To Do</span>;
      case 'In Progress': return <span className="badge bg-primary rounded-pill px-2.5 py-1">In Progress</span>;
      case 'Done': return <span className="badge bg-success rounded-pill px-2.5 py-1">Done</span>;
      default: return <span className="badge bg-dark rounded-pill px-2.5 py-1">{status}</span>;
    }
  };

  // Helper render Badge mức độ ưu tiên
  const renderPriorityBadge = (priority) => {
    switch (priority) {
      case 'Cao': return <span className="text-danger fw-bold">⚠ Cao</span>;
      case 'Trung bình': return <span className="text-warning fw-bold">➡ Trung bình</span>;
      case 'Thấp': return <span className="text-muted">⬇ Thấp</span>;
      default: return <span>{priority}</span>;
    }
  };

  return (
    <div className="container-fluid">
      {/* Tiêu đề trang */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark mb-1">Không gian làm việc dự án</h2>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item"><a href="/dashboard" className="text-decoration-none">Dashboard</a></li>
            <li className="breadcrumb-item active" aria-current="page">Project Workspace</li>
          </ol>
        </nav>
      </div>

      {/* SECTION 1: TIẾN ĐỘ TỔNG THỂ & KHÔNG GIAN SỐ */}
      <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '12px' }}>
        <div className="card-body p-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-7 border-end-lg">
              <span className="badge bg-success-light text-success fw-bold px-3 py-1.5 mb-2 rounded">Capstone Project</span>
              <h4 className="fw-bold text-dark mb-3">{projectLinks.title}</h4>
              
              {/* Thanh tiến độ */}
              <div className="mb-2 d-flex justify-content-between align-items-center">
                <span className="text-secondary small fw-semibold">Tiến độ hoàn thiện dự án</span>
                <span className="text-success fw-bold">{projectLinks.progress}%</span>
              </div>
              <div className="progress mb-2" style={{ height: '10px', borderRadius: '5px' }}>
                <div 
                  className="progress-bar bg-success progress-bar-striped progress-bar-animated" 
                  role="progressbar" 
                  style={{ width: `${projectLinks.progress}%` }}
                  aria-valuenow={projectLinks.progress} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                ></div>
              </div>
            </div>

            {/* Các liên kết nền tảng làm việc nhóm */}
            <div className="col-lg-5">
              <h6 className="fw-bold text-dark mb-3">Workspace Links</h6>
              <div className="row g-2">
                <div className="col-6">
                  <a href={projectLinks.github} target="_blank" rel="noreferrer" className="btn btn-light border text-dark w-100 py-2 text-start text-truncate small">
                    <i className="bi bi-github text-dark me-2"></i> GitHub Repository
                  </a>
                </div>
                <div className="col-6">
                  <a href={projectLinks.jira} target="_blank" rel="noreferrer" className="btn btn-light border text-dark w-100 py-2 text-start text-truncate small">
                    <i className="bi bi-kanban text-primary me-2"></i> Jira / Trello Board
                  </a>
                </div>
                <div className="col-6">
                  <a href={projectLinks.figma} target="_blank" rel="noreferrer" className="btn btn-light border text-dark w-100 py-2 text-start text-truncate small">
                    <i className="bi bi-figma text-danger me-2"></i> Figma UI Design
                  </a>
                </div>
                <div className="col-6">
                  <a href={projectLinks.docs} target="_blank" rel="noreferrer" className="btn btn-light border text-dark w-100 py-2 text-start text-truncate small">
                    <i className="bi bi-file-earmark-word text-info me-2"></i> Google Docs Shared
                  </a>
                </div>
              </div>
              <div className="mt-2 text-end">
                <button onClick={handleUpdateRepo} className="btn btn-link btn-sm text-decoration-none text-success p-0 small">
                  <i className="bi bi-pencil-square me-1"></i>Cập nhật link Git
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* CỘT TRÁI (CHIẾM 8 PHẦN): QUẢN LÝ TASKS */}
        <div className="col-xl-8 col-lg-7">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <h5 className="card-title fw-bold text-dark mb-0">Bảng theo dõi công việc (Tasks)</h5>
                <button className="btn btn-success btn-sm px-3 fw-semibold py-1.5" onClick={() => alert('Chức năng thêm Task mới sẽ kết nối trực tiếp với Database API!')}>
                  + Thêm Task mới
                </button>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light text-secondary">
                    <tr>
                      <th scope="col" className="ps-3">Tên công việc</th>
                      <th scope="col">Người làm</th>
                      <th scope="col">Độ ưu tiên</th>
                      <th scope="col">Hạn chót</th>
                      <th scope="col" className="pe-3">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((task) => (
                      <tr key={task.id}>
                        <td className="ps-3 fw-semibold text-dark">{task.title}</td>
                        <td><span className="text-secondary small">{task.assignee}</span></td>
                        <td>{renderPriorityBadge(task.priority)}</td>
                        <td><span className="text-muted small">{task.deadline}</span></td>
                        <td className="pe-3">{renderStatusBadge(task.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI (CHIẾM 4 PHẦN): LỊCH HỌP VÀ ĐỒNG BỘ */}
        <div className="col-xl-4 col-lg-5">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-dark mb-3">Lịch họp & Nhắc nhở</h5>
              <p className="text-muted small mb-4">Các buổi thảo luận, Review tiến độ với Giảng viên hướng dẫn (Mentor).</p>

              <div className="d-flex flex-column gap-3">
                {meetings.map((meet) => (
                  <div 
                    key={meet.id} 
                    className="p-3 rounded border border-light" 
                    style={{ 
                      backgroundColor: meet.status === 'Sắp diễn ra' ? '#f0f9ff' : '#f8f9fa',
                      borderLeft: meet.status === 'Sắp diễn ra' ? '4px solid #0ea5e9' : '4px solid #6c757d' 
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h6 className="fw-bold text-dark mb-0 small">{meet.title}</h6>
                      <span className={`badge ${meet.status === 'Sắp diễn ra' ? 'bg-info text-dark' : 'bg-secondary'} rounded-pill`} style={{fontSize: '10px'}}>
                        {meet.status}
                      </span>
                    </div>
                    <div className="small text-secondary">
                      <p className="mb-1"><i className="bi bi-calendar3 me-2"></i>{meet.date}</p>
                      <p className="mb-1"><i className="bi bi-clock me-2"></i>{meet.time}</p>
                      <p className="mb-0 text-dark font-medium"><i className="bi bi-geo-alt me-2"></i>{meet.type}</p>
                    </div>
                    {meet.status === 'Sắp diễn ra' && (
                      <div className="mt-2 text-end">
                        <button className="btn btn-sm btn-primary py-0.5 px-2 fs-7" onClick={() => alert('Đang mở link Google Meet...')}>Vào họp</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectWorkspace;

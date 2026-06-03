// src/pages/Dashboard/Student/MentorRequests.jsx
import React, { useState } from 'react';

const MentorRequests = () => {
  // 1. Mock dữ liệu danh sách Mentor có sẵn trên hệ thống để chọn
  const [availableMentors] = useState([
    { id: 1, name: 'Nguyễn Văn A', email: 'anv@fpt.edu.vn', department: 'Kỹ thuật phần mềm', slots: '2/3 nhóm' },
    { id: 2, name: 'Trần Thị B', email: 'btt@fpt.edu.vn', department: 'An toàn thông tin', slots: '1/3 nhóm' },
    { id: 3, name: 'Phạm Hồng C', email: 'cph@fpt.edu.vn', department: 'Hệ thống thông tin', slots: '3/3 nhóm (Full)' },
    { id: 4, name: 'Lê Hoàng D', email: 'dlh@fpt.edu.vn', department: 'Kỹ thuật phần mềm', slots: '0/3 nhóm' },
  ]);

  // 2. Mock lịch sử các yêu cầu đã gửi của nhóm
  const [requestHistory, setRequestHistory] = useState([
    {
      id: 101,
      mentorName: 'Phạm Hồng C',
      dateSent: '02/06/2026',
      proposalLink: 'https://docs.google.com/document/d/123...',
      message: 'Chào thầy, nhóm chúng em rất mong muốn được thầy hướng dẫn đề tài Smart Parking System ạ.',
      status: 'Từ chối',
      feedback: 'Hiện tại thầy đã nhận đủ số lượng nhóm đăng ký nâng cao trong kỳ này rồi em nhé.'
    },
    {
      id: 102,
      mentorName: 'Nguyễn Văn A',
      dateSent: '04/06/2026',
      proposalLink: 'https://docs.google.com/document/d/123...',
      message: 'Chào thầy, chúng em đã chỉnh sửa lại đề tài theo góp ý và gửi lại yêu cầu ạ.',
      status: 'Chờ phản hồi',
      feedback: null
    }
  ]);

  // State quản lý form gửi yêu cầu mới
  const [selectedMentor, setSelectedMentor] = useState('');
  const [proposalLink, setProposalLink] = useState('');
  const [message, setMessage] = useState('');

  // Hàm xử lý gửi yêu cầu mới
  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (!selectedMentor) {
      alert('Vui lòng chọn Giảng viên bạn muốn gửi yêu cầu!');
      return;
    }

    const mentorObj = availableMentors.find(m => m.id === parseInt(selectedMentor));

    const newRequest = {
      id: Date.now(),
      mentorName: mentorObj.name,
      dateSent: new Date().toLocaleDateString('vi-VN'),
      proposalLink: proposalLink,
      message: message,
      status: 'Chờ phản hồi',
      feedback: null
    };

    setRequestHistory([newRequest, ...requestHistory]);
    // Reset form
    setSelectedMentor('');
    setProposalLink('');
    setMessage('');
    alert(`Đã gửi yêu cầu hướng dẫn thành công tới Mentor ${mentorObj.name}!`);
  };

  // Hàm helper render badge trạng thái
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'Chờ phản hồi':
        return <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">Chờ phản hồi</span>;
      case 'Đồng ý':
        return <span className="badge bg-success px-3 py-2 rounded-pill">Đồng ý</span>;
      case 'Từ chối':
        return <span className="badge bg-danger px-3 py-2 rounded-pill">Từ chối</span>;
      default:
        return <span className="badge bg-secondary px-3 py-2 rounded-pill">{status}</span>;
    }
  };

  return (
    <div className="container-fluid">
      {/* Tiêu đề trang */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark mb-1">Yêu cầu Mentor (GVHD)</h2>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item"><a href="/dashboard" className="text-decoration-none">Dashboard</a></li>
            <li className="breadcrumb-item active" aria-current="page">Mentor Requests</li>
          </ol>
        </nav>
      </div>

      <div className="row g-4">
        {/* CỘT TRÁI: FORM GỬI YÊU CẦU MỚI */}
        <div className="col-xl-4 col-lg-5">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-success mb-3">Gửi yêu cầu mới</h5>
              <p className="text-muted small mb-4">
                Chọn Giảng viên phù hợp với định hướng đề tài của nhóm để gửi đề xuất hướng dẫn Capstone Project.
              </p>

              <form onSubmit={handleSubmitRequest}>
                {/* Chọn Mentor */}
                <div className="mb-3">
                  <label className="form-label fw-semibold text-dark small">Chọn Giảng viên</label>
                  <select 
                    className="form-select" 
                    value={selectedMentor}
                    onChange={(e) => setSelectedMentor(e.target.value)}
                    required
                  >
                    <option value="">-- Chọn Giảng viên --</option>
                    {availableMentors.map((mentor) => (
                      <option 
                        key={mentor.id} 
                        value={mentor.id} 
                        disabled={mentor.slots.includes('Full')}
                      >
                        {mentor.name} ({mentor.department}) - Slot: {mentor.slots}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Link Proposal / Tài liệu đề tài */}
                <div className="mb-3">
                  <label className="form-label fw-semibold text-dark small">Link tài liệu đề tài (Google Docs/Drive)</label>
                  <input 
                    type="url" 
                    className="form-control" 
                    placeholder="https://docs.google.com/..." 
                    value={proposalLink}
                    onChange={(e) => setProposalLink(e.target.value)}
                    required
                  />
                </div>

                {/* Tin nhắn / Lời nhắn gửi Mentor */}
                <div className="mb-4">
                  <label className="form-label fw-semibold text-dark small">Lời nhắn gửi tới Mentor</label>
                  <textarea 
                    className="form-control" 
                    rows="4" 
                    placeholder="Giới thiệu ngắn gọn về mong muốn của nhóm và định hướng công nghệ..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                {/* Nút gửi */}
                <button type="submit" className="btn btn-success w-100 py-2 fw-semibold shadow-sm">
                  Gửi yêu cầu hướng dẫn
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: LỊCH SỬ CÁC YÊU CẦU ĐÃ GỬI */}
        <div className="col-xl-8 col-lg-7">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-dark mb-4">Lịch sử gửi yêu cầu</h5>

              {requestHistory.length === 0 ? (
                <div className="text-center py-5 text-muted">
                  <p className="mb-0">Nhóm chưa gửi yêu cầu hướng dẫn nào.</p>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {requestHistory.map((req) => (
                    <div key={req.id} className="p-3 rounded border border-light bg-light-soft shadow-sm" style={{ backgroundColor: '#fcfdfe', borderLeft: '4px solid #198754' }}>
                      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
                        <div>
                          <h6 className="fw-bold text-dark mb-0 fs-5">Mentor: {req.mentorName}</h6>
                          <small className="text-muted">Ngày gửi: {req.dateSent}</small>
                        </div>
                        <div>
                          {renderStatusBadge(req.status)}
                        </div>
                      </div>

                      <div className="mt-2 text-dark small">
                        <p className="mb-1"><strong>Tài liệu kèm theo:</strong> <a href={req.proposalLink} target="_blank" rel="noreferrer" className="text-decoration-none word-break">{req.proposalLink}</a></p>
                        <p className="mb-1 text-secondary"><strong>Lời nhắn:</strong> "{req.message}"</p>
                      </div>

                      {/* Hiển thị phản hồi từ Mentor nếu bị Từ chối hoặc có lời nhắn lại */}
                      {req.feedback && (
                        <div className="mt-3 p-2 bg-danger-light text-danger rounded small">
                          <strong>Phản hồi từ Mentor:</strong> {req.feedback}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorRequests;
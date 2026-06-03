// src/pages/Dashboard/Student/Submissions.jsx
import React, { useState } from 'react';

const Submissions = () => {
  // 1. Mock thông tin cổng nộp bài đang mở (Active Submission Slot)
  const [activeSlot] = useState({
    milestoneId: 3,
    title: 'Milestone 3: Midterm Defense (Bảo vệ tiến độ)',
    deadline: '23:59 - 16/06/2026',
    status: 'Đang mở cổng',
    allowedFormats: 'PDF, ZIP, DOCX, Google Drive/GitHub Links',
    maxSize: '50MB'
  });

  // State quản lý dữ liệu form nhập vào
  const [submitData, setSubmitData] = useState({
    repoLink: 'https://github.com/datnb/smart-parking-system',
    docLink: '',
    note: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 2. Mock lịch sử các bài đã nộp trước đó (Submission History)
  const [submissionHistory, setSubmissionHistory] = useState([
    {
      id: 201,
      milestone: 'Milestone 2: SRS & System Design',
      submittedAt: '15:20 - 01/06/2026',
      submittedBy: 'Nguyễn Bảo Đạt',
      files: [
        { name: 'SRS_Smart_Parking_v1.0.pdf', size: '2.4 MB' },
        { name: 'Database_Script_ERD.sql', size: '45 KB' }
      ],
      links: ['https://figma.com/file/smart-parking-ui'],
      status: 'Approved', // Approved | Rejected | Reviewing
      feedback: 'Tài liệu chuẩn bị rất chi tiết, sơ đồ ERD chuẩn hóa tốt. Tuy nhiên cần làm rõ hơn luồng xử lý nhận diện biển số xe ở chương 3. Khá khen cho nhóm!',
      reviewer: 'Giảng viên hướng dẫn'
    },
    {
      id: 200,
      milestone: 'Milestone 1: Topic Selection & Proposal',
      submittedAt: '09:15 - 14/05/2026',
      submittedBy: 'Nguyễn Bảo Đạt',
      files: [
        { name: 'Proposal_Smart_Parking_System.pdf', size: '1.1 MB' }
      ],
      links: [],
      status: 'Approved',
      feedback: 'Đề tài có tính thực tiễn tốt, phù hợp với xu hướng Smart City. Đồng ý thông qua bản đề xuất.',
      reviewer: 'Hội đồng Bộ môn'
    }
  ]);

  // Hàm xử lý nộp bài giả lập
  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (!submitData.docLink && !submitData.note) {
      alert('Vui lòng bổ sung liên kết tài liệu hoặc ghi chú trước khi nộp bài!');
      return;
    }

    setIsSubmitting(true);
    
    // Giả lập hiệu ứng gửi API lên Server
    setTimeout(() => {
      const newSubmission = {
        id: Date.now(),
        milestone: activeSlot.title,
        submittedAt: new Date().toLocaleString('vi-VN', { hour12: false }),
        submittedBy: 'Nguyễn Bảo Đạt',
        files: [{ name: 'Sản_phẩm_giữa_kỳ_đính_kèm.zip', size: '14.2 MB' }],
        links: [submitData.repoLink, submitData.docLink].filter(Boolean),
        status: 'Reviewing',
        feedback: 'Bài làm đang chờ Giảng viên chấm điểm và nhận xét.',
        reviewer: 'Đang chờ...'
      };

      setSubmissionHistory([newSubmission, ...submissionHistory]);
      setIsSubmitting(false);
      alert('Nộp sản phẩm dự án thành công! Trạng thái đã được chuyển sang Chờ đánh giá.');
      setSubmitData({ ...submitData, docLink: '', note: '' });
    }, 1500);
  };

  // Helper render Badge trạng thái phê duyệt bài làm
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return <span className="badge bg-success rounded-pill px-2.5 py-1"><i className="bi bi-check-circle-fill me-1"></i> Đã thông qua</span>;
      case 'Reviewing':
        return <span className="badge bg-warning text-dark rounded-pill px-2.5 py-1"><i className="bi bi-hourglass-split me-1"></i> Chờ đánh giá</span>;
      case 'Rejected':
        return <span className="badge bg-danger rounded-pill px-2.5 py-1"><i className="bi bi-exclamation-triangle-fill me-1"></i> Cần sửa lại</span>;
      default:
        return <span className="badge bg-secondary rounded-pill px-2.5 py-1">{status}</span>;
    }
  };

  return (
    <div className="container-fluid">
      {/* Tiêu đề trang */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark mb-1">Nộp sản phẩm & Báo cáo</h2>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item"><a href="/dashboard" className="text-decoration-none">Dashboard</a></li>
            <li className="breadcrumb-item active" aria-current="page">Submissions</li>
          </ol>
        </nav>
      </div>

      <div className="row g-4">
        {/* CỘT TRÁI: FORM NỘP BÀI GIAI ĐOẠN HIỆN TẠI */}
        <div className="col-xl-5 col-lg-6">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between pb-3 border-bottom mb-4">
                <h5 className="fw-bold text-dark mb-0">Cổng nộp bài hiện tại</h5>
                <span className="badge bg-success-light text-success fw-bold px-2.5 py-1 rounded">
                  {activeSlot.status}
                </span>
              </div>

              {/* Thông tin hạn nộp */}
              <div className="bg-light p-3 rounded mb-4" style={{ borderLeft: '4px solid #198754' }}>
                <h6 className="fw-bold text-dark mb-1">{activeSlot.title}</h6>
                <p className="mb-1 text-danger small"><i className="bi bi-clock-fill me-1"></i> <strong>Hạn chót: {activeSlot.deadline}</strong></p>
                <p className="mb-0 text-muted small" style={{ fontSize: '12px' }}>Định dạng: {activeSlot.allowedFormats} (Tối đa {activeSlot.maxSize})</p>
              </div>

              {/* Form nộp bài */}
              <form onSubmit={handleSubmitForm}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary small">Đường dẫn GitHub Repository của nhóm</label>
                  <div className="input-group">
                    <span className="input-group-text bg-white text-muted border-end-0"><i className="bi bi-github"></i></span>
                    <input 
                      type="url" 
                      className="form-control border-start-0 ps-1 small" 
                      value={submitData.repoLink}
                      onChange={(e) => setSubmitData({ ...submitData, repoLink: e.target.value })}
                      placeholder="https://github.com/..." 
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary small">Link Google Drive (Báo cáo / Slide thuyết trình) <span className="text-danger">*</span></label>
                  <div className="input-group">
                    <span className="input-group-text bg-white text-muted border-end-0"><i className="bi bi-google"></i></span>
                    <input 
                      type="url" 
                      className="form-control border-start-0 ps-1 small" 
                      value={submitData.docLink}
                      onChange={(e) => setSubmitData({ ...submitData, docLink: e.target.value })}
                      placeholder="https://drive.google.com/file/d/..." 
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold text-secondary small">Kèm file đính kèm (Nén .ZIP hoặc bản mềm .PDF) - Giả lập</label>
                  <div className="border border-dashed rounded p-3 text-center bg-light" style={{ cursor: 'pointer' }} onClick={() => alert('Chức năng tải lên file cục bộ đang thiết lập...')}>
                    <i className="bi bi-cloud-arrow-up text-success fs-2 d-block mb-1"></i>
                    <span className="text-dark small font-medium d-block">Click để tải file đính kèm</span>
                    <span className="text-muted small" style={{fontSize:'11px'}}>Hỗ trợ định dạng zip, rar, pdf</span>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold text-secondary small">Ghi chú gửi Mentor / Hội đồng</label>
                  <textarea 
                    className="form-control small" 
                    rows="3" 
                    value={submitData.note}
                    onChange={(e) => setSubmitData({ ...submitData, note: e.target.value })}
                    placeholder="Nhập nội dung tin nhắn, lời nhắn hoặc mô tả ngắn gọn..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-success w-100 py-2.5 fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Đang đồng bộ dữ liệu...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send-check"></i> Xác nhận nộp bài
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: LỊCH SỬ VÀ PHẢN HỒI (SUBMISSION LOGS) */}
        <div className="col-xl-7 col-lg-6">
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-dark mb-4">Lịch sử nộp bài & Đánh giá</h5>

              <div className="d-flex flex-column gap-4">
                {submissionHistory.map((sub) => (
                  <div key={sub.id} className="p-3.5 border rounded" style={{ backgroundColor: '#fff', border: '1px solid #eef1f4' }}>
                    
                    {/* Phần đầu log bài nộp */}
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
                      <div>
                        <h6 className="fw-bold text-dark mb-1 small">{sub.milestone}</h6>
                        <span className="text-muted small" style={{ fontSize: '11px' }}>
                          <i className="bi bi-person me-1"></i> Người nộp: {sub.submittedBy} | <i className="bi bi-calendar3 me-1"></i> {sub.submittedAt}
                        </span>
                      </div>
                      <div>
                        {renderStatusBadge(sub.status)}
                      </div>
                    </div>

                    {/* Danh sách file và link đính kèm */}
                    <div className="mb-3 d-flex flex-column gap-1.5">
                      {sub.files.map((f, fIdx) => (
                        <div key={fIdx} className="d-flex align-items-center text-primary small bg-light p-2 rounded border border-light" style={{fontSize: '12px'}}>
                          <i className="bi bi-file-earmark-zip me-2 text-warning fs-6"></i>
                          <span className="text-dark font-medium text-truncate me-auto">{f.name}</span>
                          <span className="text-secondary ps-2" style={{fontSize: '11px'}}>{f.size}</span>
                        </div>
                      ))}
                      {sub.links.map((l, lIdx) => (
                        <div key={lIdx} className="d-flex align-items-center text-truncate small bg-light p-2 rounded border border-light" style={{fontSize: '12px'}}>
                          <i className="bi bi-link-45deg me-2 text-info fs-5"></i>
                          <a href={l} target="_blank" rel="noreferrer" className="text-decoration-none text-primary text-truncate">
                            {l}
                          </a>
                        </div>
                      ))}
                    </div>

                    {/* Nhận xét từ người kiểm duyệt */}
                    <div className="p-3 bg-light rounded" style={{ borderLeft: '3px solid #6c757d' }}>
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-bold text-dark small" style={{ fontSize: '12px' }}>
                          <i className="bi bi-chat-left-text me-1"></i> Phản hồi từ: {sub.reviewer}
                        </span>
                      </div>
                      <p className="mb-0 text-secondary small italic text-justify">
                        "{sub.feedback}"
                      </p>
                    </div>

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

export default Submissions;
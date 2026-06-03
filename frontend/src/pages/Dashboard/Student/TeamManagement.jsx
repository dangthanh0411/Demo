// src/pages/Dashboard/Student/TeamManagement.jsx
import React, { useState } from 'react';

const TeamManagement = () => {
  // 1. Mock dữ liệu thông tin nhóm & đề tài
  const [teamInfo, setTeamInfo] = useState({
    teamName: 'G7-SEP490',
    joinCode: 'FPT-X9Z2A1', // Mã để thành viên khác nhập vào nhóm
    projectTitle: 'Hệ thống Quản lý Bãi xe Thông minh (Smart Parking System)',
    mentor: 'Nguyễn Văn A',
    coMentor: 'Trần Thị B',
    status: 'Đã phê duyệt đề tài',
  });

  // 2. Mock danh sách thành viên hiện tại
  const [members, setMembers] = useState([
    { id: 1, name: 'Nguyễn Bảo Đạt', rollNumber: 'SE180000', email: 'datnbse180000@fpt.edu.vn', role: 'Leader', isMe: true },
    { id: 2, name: 'Lê Văn Bình', rollNumber: 'SE180123', email: 'binhlvinh@fpt.edu.vn', role: 'Developer', isMe: false },
    { id: 3, name: 'Phạm Thị Thảo', rollNumber: 'SE180456', email: 'thaopt@fpt.edu.vn', role: 'Tester/BA', isMe: false },
    { id: 4, name: 'Hoàng Văn Minh', rollNumber: 'SE180789', email: 'minhhv@fpt.edu.vn', role: 'Developer', isMe: false },
  ]);

  // 3. Mock danh sách lời mời đang chờ xử lý (Pending Invites)
  const [pendingInvites, setPendingInvites] = useState([
    { id: 5, name: 'Trần Tuấn Kiệt', rollNumber: 'SE181111', email: 'kiettt@fpt.edu.vn', status: 'Chờ phản hồi' }
  ]);

  // State xử lý ô nhập email mời thành viên mới
  const [inviteEmail, setInviteEmail] = useState('');

  // Hàm xử lý gửi lời mời
  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    // Thêm tạm vào danh sách chờ để demo trực quan
    const newInvite = {
      id: Date.now(),
      name: 'Học viên mới',
      rollNumber: 'SE18xxxx',
      email: inviteEmail,
      status: 'Chờ phản hồi'
    };
    setPendingInvites([...pendingInvites, newInvite]);
    setInviteEmail('');
    alert(`Đã gửi lời mời tham gia nhóm tới: ${inviteEmail}`);
  };

  return (
    <div className="container-fluid">
      {/* Tiêu đề trang */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Quản lý nhóm</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><a href="/dashboard" className="text-decoration-none">Dashboard</a></li>
              <li className="breadcrumb-item active" aria-current="page">Team Management</li>
            </ol>
          </nav>
        </div>
        <span className={`badge bg-${teamInfo.status === 'Đã phê duyệt đề tài' ? 'success' : 'warning'} p-2 fs-6`}>
          {teamInfo.status}
        </span>
      </div>

      <div className="row g-4">
        {/* CỘT TRÁI: THÔNG TIN CHUNG VÀ THÀNH VIÊN */}
        <div className="col-xl-8 col-lg-7">
          
          {/* Card 1: Thông tin nhóm & Dự án */}
          <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-success mb-3">Thông tin Đề tài & Nhóm</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <p className="mb-1 text-muted small">Tên nhóm</p>
                  <p className="fw-semibold fs-5 text-dark">{teamInfo.teamName}</p>
                </div>
                <div className="col-md-6">
                  <p className="mb-1 text-muted small">Mã tham gia nhóm (Join Code)</p>
                  <div className="d-flex align-items-center">
                    <code className="fw-bold fs-5 text-danger bg-light px-2 py-1 rounded me-2">{teamInfo.joinCode}</code>
                    <button 
                      className="btn btn-sm btn-outline-secondary py-1 px-2"
                      onClick={() => {
                        navigator.clipboard.writeText(teamInfo.joinCode);
                        alert('Đã sao chép mã nhóm thành công!');
                      }}
                    >
                      Sao chép
                    </button>
                  </div>
                </div>
                <div className="col-12 border-top pt-3 mt-3">
                  <p className="mb-1 text-muted small">Đề tài đăng ký</p>
                  <p className="fw-bold text-dark fs-5">{teamInfo.projectTitle}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Danh sách thành viên */}
          <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title fw-bold text-dark mb-0">Thành viên nhóm ({members.length}/5)</h5>
                <span className="text-muted small">Tối đa: 5 thành viên</span>
              </div>
              
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light text-secondary">
                    <tr>
                      <th scope="col" className="ps-3">Họ và Tên</th>
                      <th scope="col">MSSV</th>
                      <th scope="col">Email</th>
                      <th scope="col">Vai trò</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member) => (
                      <tr key={member.id} className={member.isMe ? 'table-success-light' : ''}>
                        <td className="ps-3 fw-semibold">
                          {member.name} {member.isMe && <span className="badge bg-primary ms-1">Tôi</span>}
                        </td>
                        <td><span className="badge bg-light text-dark">{member.rollNumber}</span></td>
                        <td className="text-muted small">{member.email}</td>
                        <td>
                          <span className={`badge ${member.role === 'Leader' ? 'bg-danger' : 'bg-secondary'} rounded-pill px-3`}>
                            {member.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>

        {/* CỘT PHẢI: MENTOR & MỜI THÀNH VIÊN */}
        <div className="col-xl-4 col-lg-5">
          
          {/* Card 3: Giảng viên hướng dẫn */}
          <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-dark mb-3">Giảng viên hướng dẫn</h5>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-primary-light rounded-circle p-3 text-primary fw-bold me-3 text-center" style={{ width: '50px', height: '50px', lineHeight: '20px' }}>
                  M
                </div>
                <div>
                  <p className="mb-0 fw-bold text-dark">{teamInfo.mentor}</p>
                  <p className="mb-0 text-muted small">Mentor chính</p>
                </div>
              </div>
              <div className="d-flex align-items-center border-top pt-3">
                <div className="bg-info-light rounded-circle p-3 text-info fw-bold me-3 text-center" style={{ width: '50px', height: '50px', lineHeight: '20px' }}>
                  CM
                </div>
                <div>
                  <p className="mb-0 fw-semibold text-dark">{teamInfo.coMentor}</p>
                  <p className="mb-0 text-muted small">Co-Mentor</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Mời thành viên mới (Chỉ hiển thị đầy đủ tính năng nếu là Leader) */}
          <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '12px' }}>
            <div className="card-body p-4">
              <h5 className="card-title fw-bold text-dark mb-2">Mời thành viên</h5>
              <p className="text-muted small mb-3">Nhập email FPT của sinh viên để gửi lời mời tham gia nhóm của bạn.</p>
              
              <form onSubmit={handleInvite} className="mb-4">
                <div className="input-group">
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="example@fpt.edu.vn"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    required
                  />
                  <button className="btn btn-success" type="submit">Gửi</button>
                </div>
              </form>

              {/* Danh sách chờ */}
              <div>
                <h6 className="fw-bold text-secondary mb-2 small text-uppercase tracking-wider">Lời mời đang chờ ({pendingInvites.length})</h6>
                {pendingInvites.length === 0 ? (
                  <p className="text-muted small italic mb-0">Không có lời mời nào đang chờ.</p>
                ) : (
                  <div className="list-group list-group-flush">
                    {pendingInvites.map((invite) => (
                      <div key={invite.id} className="list-group-item px-0 d-flex justify-content-between align-items-center py-2 border-0 border-bottom-dashed">
                        <div>
                          <p className="mb-0 small fw-semibold text-dark">{invite.email}</p>
                          <span className="text-muted style={{fontSize: '11px'}}">{invite.rollNumber}</span>
                        </div>
                        <span className="badge bg-warning text-dark rounded-pill" style={{ fontSize: '11px' }}>
                          {invite.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TeamManagement;
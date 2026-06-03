import React from 'react';
import { Row, Col, Card, Button, ProgressBar } from 'react-bootstrap';
import { 
  FaClipboardList, FaCalendarDay, FaCheckCircle, 
  FaPercentage, FaFileDownload, FaPlay 
} from 'react-icons/fa';

const CommitteeDashboard = () => {
  // Mock data mô phỏng chính xác theo hình thiết kế Figma của Đạt
  const stats = [
    {
      label: 'AWAITING',
      value: '14',
      desc: 'Projects Awaiting Evaluation',
      icon: FaClipboardList,
      color: '#4e73df',
      bgIcon: 'rgba(78, 115, 223, 0.1)'
    },
    {
      label: 'TODAY',
      value: '5',
      desc: 'Scheduled Defenses',
      icon: FaCalendarDay,
      color: '#1cc88a',
      bgIcon: 'rgba(28, 200, 138, 0.1)'
    },
    {
      label: 'TOTAL',
      value: '128',
      desc: 'Completed Evaluations',
      icon: FaCheckCircle,
      color: '#36b9cc',
      bgIcon: 'rgba(54, 185, 204, 0.1)'
    },
    {
      label: 'RATE',
      value: '92%',
      desc: 'Published Results',
      icon: FaPercentage,
      color: '#f6c23e',
      bgIcon: 'rgba(246, 194, 62, 0.1)',
      hasProgress: true,
      progressValue: 92
    }
  ];

  return (
    <div className="px-2 py-3" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      
      {/* Header chính của Dashboard */}
      <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-light">
        <div>
          <h3 className="fw-bold text-dark m-0" style={{ letterSpacing: '-0.5px', fontSize: '1.75rem' }}>
            Committee Evaluation
          </h3>
          <p className="text-muted small m-0 mt-1" style={{ fontSize: '0.85rem' }}>
            Fall 2023 Defense Cycle <span className="mx-1.5">&bull;</span> Week 2
          </p>
        </div>
        
        {/* Nút Export Report góc phải */}
        <Button 
          variant="white" 
          className="border shadow-sm px-3 py-2 rounded-3 d-flex align-items-center gap-2 bg-white text-secondary fw-semibold"
          style={{ fontSize: '0.8rem' }}
          onClick={() => alert('Đang xuất báo cáo...')}
        >
          <FaFileDownload size={13} />
          <span>Export Report</span>
        </Button>
      </div>

      {/* Danh sách 4 Thẻ Thống Kê (Stats Cards Row) */}
      <Row className="g-4">
        {stats.map((item, index) => (
          <Col key={index} xs={12} sm={6} lg={3}>
            <Card className="border-0 shadow-sm rounded-4 p-3 bg-white h-100 transition-all card-hover">
              <Card.Body className="p-0 d-flex flex-column justify-content-between">
                
                {/* Hàng đầu: Icon bên trái, Label phân loại chữ nhỏ bên phải */}
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div 
                    className="d-flex align-items-center justify-content-center rounded-3"
                    style={{ width: '40px', height: '40px', backgroundColor: item.bgIcon, color: item.color }}
                  >
                    <item.icon size={18} />
                  </div>
                  <span 
                    className="fw-bold text-muted text-uppercase tracking-wider" 
                    style={{ fontSize: '0.68rem', letterSpacing: '0.5px' }}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Hàng giữa: Số liệu lớn */}
                <div className="mb-1">
                  <h2 className="fw-bold m-0 text-dark" style={{ fontSize: '2rem', letterSpacing: '-0.5px' }}>
                    {item.value}
                  </h2>
                </div>

                {/* Hàng cuối: Mô tả chi tiết chức năng */}
                <div>
                  <p className="text-muted m-0" style={{ fontSize: '0.82rem', lineHeight: '1.3' }}>
                    {item.desc}
                  </p>
                </div>

                {/* Nếu là thẻ RATE (Published Results) -> Vẽ thêm thanh tiến trình nhỏ ở đáy giống ảnh mẫu */}
                {item.hasProgress && (
                  <div className="mt-3 pt-1">
                    <ProgressBar 
                      now={item.progressValue} 
                      className="rounded-pill"
                      style={{ height: '4px', backgroundColor: '#eaecf4' }}
                      variant="success"
                    />
                  </div>
                )}

              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Đạt có thể phát triển thêm danh sách lịch chấm chi tiết hoặc bảng chấm điểm ở đây nhé */}
    </div>
  );
};

export default CommitteeDashboard;
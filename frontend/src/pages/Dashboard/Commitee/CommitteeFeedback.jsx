import { useState } from 'react';
import { Card, Badge, Form, Row, Col } from 'react-bootstrap';
import { FaCommentDots, FaUserGraduate, FaChalkboardTeacher } from 'react-icons/fa';
import { mentorFeedbacks } from '../../../data/committeeData';

const ratingStyle = {
  Excellent: 'success',
  Good: 'primary',
  'Needs Improvement': 'warning',
  'At Risk': 'danger',
};

const CommitteeFeedback = () => {
  const [search, setSearch] = useState('');

  const filtered = mentorFeedbacks.filter(
    (item) =>
      item.groupId.toLowerCase().includes(search.toLowerCase()) ||
      item.project.toLowerCase().includes(search.toLowerCase()) ||
      item.mentor.toLowerCase().includes(search.toLowerCase()) ||
      item.student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-1 py-2" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="mb-4">
        <h3 className="fw-bold text-dark m-0">Feedback từ Mentor</h3>
        <p className="text-muted small m-0 mt-1">
          Xem nhận xét của mentor cho từng sinh viên theo milestone và nhóm dự án.
        </p>
      </div>

      <Row className="mb-4">
        <Col md={6} lg={4}>
          <Form.Control
            placeholder="Tìm theo nhóm, mentor, sinh viên, đề tài..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-3 py-2"
          />
        </Col>
      </Row>

      <div className="d-flex flex-column gap-3">
        {filtered.map((item) => (
          <Card key={item.id} className="border-0 shadow-sm rounded-4">
            <Card.Body className="p-4">
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                <div>
                  <h6 className="fw-bold m-0 d-flex align-items-center gap-2">
                    <FaCommentDots className="text-success" />
                    {item.milestone}
                  </h6>
                  <small className="text-muted">{item.date}</small>
                </div>
                <Badge bg={ratingStyle[item.rating] || 'secondary'} className="rounded-2 px-3 py-2">
                  {item.rating}
                </Badge>
              </div>

              <Row className="g-3 mb-3">
                <Col md={4}>
                  <div className="p-3 rounded-3 bg-light">
                    <small className="text-muted d-flex align-items-center gap-1 mb-1">
                      <FaChalkboardTeacher size={12} /> Mentor
                    </small>
                    <span className="fw-semibold small d-block">{item.mentor}</span>
                    <small className="text-muted">{item.mentorEmail}</small>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="p-3 rounded-3 bg-light">
                    <small className="text-muted d-block mb-1">Nhóm · Đề tài</small>
                    <span className="fw-semibold small d-block">
                      {item.groupId} — {item.groupName}
                    </span>
                    <small className="text-muted">{item.project}</small>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="p-3 rounded-3 bg-light">
                    <small className="text-muted d-flex align-items-center gap-1 mb-1">
                      <FaUserGraduate size={12} /> Sinh viên
                    </small>
                    <span className="fw-semibold small">{item.student}</span>
                  </div>
                </Col>
              </Row>

              <div className="p-3 rounded-3 border border-light bg-white">
                <small className="text-muted text-uppercase fw-bold d-block mb-2" style={{ fontSize: '0.7rem' }}>
                  Nội dung feedback
                </small>
                <p className="mb-0 text-secondary" style={{ lineHeight: 1.7 }}>
                  {item.feedback}
                </p>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CommitteeFeedback;

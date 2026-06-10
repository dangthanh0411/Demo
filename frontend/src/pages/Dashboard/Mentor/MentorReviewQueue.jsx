import { useCallback, useEffect, useState } from 'react';
import { Card, Badge, Button, Table, Modal, Form, Row, Col } from 'react-bootstrap';
import { FaClipboardList, FaEye } from 'react-icons/fa';
import { useAuth } from '../../../auth/AuthContext';
import {
  feedbackRatings,
  getMentorReviewQueue,
  gradeSubmission,
} from '../../../api/mentorService';

const MentorReviewQueue = () => {
  const auth = useAuth();
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState('Good');

  const loadQueue = useCallback(async () => {
    if (!auth.user?.id) return;
    setLoading(true);
    try {
      const data = await getMentorReviewQueue(auth.user.id);
      setQueue(data);
    } finally {
      setLoading(false);
    }
  }, [auth.user?.id]);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const pendingCount = queue.filter((item) => item.status === 'Pending').length;

  const openReview = (item) => {
    setSelected(item);
    setFeedback(item.feedback || '');
    setRating(item.rating || 'Good');
  };

  const submitReview = async () => {
    if (!selected || !feedback.trim()) return;
    await gradeSubmission(auth.user.id, selected.id, feedback.trim(), rating);
    setSelected(null);
    setFeedback('');
    setRating('Good');
    loadQueue();
  };

  if (loading) {
    return <div className="p-4 text-muted">Đang tải...</div>;
  }

  return (
    <div className="px-1 py-2" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark m-0">Review Queue</h3>
          <p className="text-muted small m-0 mt-1">
            Chấm bài nộp milestone và gửi feedback cho sinh viên.
          </p>
        </div>
        <Badge bg="danger" className="bg-opacity-10 text-danger px-3 py-2 rounded-3">
          {pendingCount} cần review
        </Badge>
      </div>

      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-0">
          <Table responsive className="mb-0 align-middle">
            <thead className="bg-light">
              <tr className="small text-muted text-uppercase">
                <th className="ps-4 py-3">Nhóm</th>
                <th className="py-3">Bài nộp</th>
                <th className="py-3">Milestone</th>
                <th className="py-3">Ngày nộp</th>
                <th className="py-3">Trạng thái</th>
                <th className="pe-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((item) => (
                <tr key={item.id}>
                  <td className="ps-4">
                    <div className="fw-semibold">{item.groupId} — {item.groupName}</div>
                    <small className="text-muted">{item.project}</small>
                  </td>
                  <td>{item.submission}</td>
                  <td>{item.milestone}</td>
                  <td>
                    <div>{item.submittedAt}</div>
                    {item.overdue && <small className="text-danger fw-semibold">Quá hạn</small>}
                  </td>
                  <td>
                    <Badge
                      bg={item.status === 'Graded' ? 'success' : item.overdue ? 'danger' : 'warning'}
                      className="bg-opacity-10 text-dark rounded-2"
                    >
                      {item.status}
                    </Badge>
                  </td>
                  <td className="pe-4 text-end">
                    <Button
                      size="sm"
                      variant={item.status === 'Graded' ? 'outline-secondary' : 'outline-success'}
                      className="rounded-2 px-3"
                      onClick={() => openReview(item)}
                    >
                      {item.status === 'Graded' ? (
                        <><FaEye className="me-1" size={11} /> Xem</>
                      ) : (
                        'Review'
                      )}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={Boolean(selected)} onHide={() => setSelected(null)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold d-flex align-items-center gap-2">
            <FaClipboardList className="text-success" />
            Review — {selected?.submission}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="g-3 mb-3">
            <Col md={6}>
              <small className="text-muted d-block">Nhóm</small>
              <span className="fw-semibold">{selected?.groupId} — {selected?.groupName}</span>
            </Col>
            <Col md={6}>
              <small className="text-muted d-block">Đề tài</small>
              <span className="fw-semibold">{selected?.project}</span>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label className="small fw-semibold">Đánh giá</Form.Label>
            <Form.Select value={rating} onChange={(e) => setRating(e.target.value)} disabled={selected?.status === 'Graded'}>
              {feedbackRatings.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group>
            <Form.Label className="small fw-semibold">Feedback cho nhóm</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Nhập nhận xét chi tiết cho sinh viên..."
              disabled={selected?.status === 'Graded'}
            />
          </Form.Group>

          {selected?.status === 'Graded' && (
            <div className="mt-3 p-3 rounded-3 bg-light small text-secondary">
              Feedback đã gửi — Committee có thể xem trong mục Mentor Feedback.
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="light" onClick={() => setSelected(null)}>Đóng</Button>
          {selected?.status !== 'Graded' && (
            <Button style={{ backgroundColor: '#103d2b', border: 'none' }} onClick={submitReview}>
              Gửi feedback
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default MentorReviewQueue;

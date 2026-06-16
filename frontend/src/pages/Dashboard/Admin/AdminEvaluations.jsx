import { useCallback, useEffect, useMemo, useState } from 'react';
import { Card, Table, Badge, Alert, Modal, Row, Col } from 'react-bootstrap';
import { FaCheckSquare, FaEye } from 'react-icons/fa';
import { getAdminEvaluations } from '../../../api/adminService';
import { recommendationStyle } from '../../../api/committeeService';

const AdminEvaluations = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setItems(await getAdminEvaluations());
    } catch {
      setError('Failed to load evaluations.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const stats = useMemo(() => {
    const completed = items.filter((item) => item.evaluation).length;
    const pass = items.filter((item) => item.evaluation?.recommendation === 'Pass').length;
    const fail = items.filter((item) => item.evaluation?.recommendation === 'Fail').length;
    return { total: items.length, completed, pending: items.length - completed, pass, fail };
  }, [items]);

  if (loading) {
    return <div className="p-4 text-muted">Loading evaluations...</div>;
  }

  return (
    <div className="px-1 py-2">
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark m-0 d-flex align-items-center gap-2">
            <FaCheckSquare className="text-success" /> Evaluation Monitoring
          </h3>
          <p className="text-muted small m-0 mt-1">
            Monitor defense evaluation results submitted by committee members.
          </p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <Badge bg="secondary" className="rounded-3 px-3 py-2">Total: {stats.total}</Badge>
          <Badge bg="success" className="rounded-3 px-3 py-2">Graded: {stats.completed}</Badge>
          <Badge bg="warning" text="dark" className="rounded-3 px-3 py-2">Pending: {stats.pending}</Badge>
          <Badge bg="success" className="bg-opacity-10 text-success rounded-3 px-3 py-2">Pass: {stats.pass}</Badge>
          <Badge bg="danger" className="bg-opacity-10 text-danger rounded-3 px-3 py-2">Fail: {stats.fail}</Badge>
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-0">
          <Table responsive className="mb-0 align-middle">
            <thead className="bg-light">
              <tr className="small text-muted text-uppercase">
                <th className="ps-4 py-3">Group</th>
                <th className="py-3">Project</th>
                <th className="py-3">Semester</th>
                <th className="py-3">Committee</th>
                <th className="py-3">Schedule</th>
                <th className="py-3">Score</th>
                <th className="py-3">Result</th>
                <th className="pe-4 py-3 text-end">Detail</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const ev = item.evaluation;
                return (
                  <tr key={item.defenseId}>
                    <td className="ps-4">
                      <div className="fw-bold">{item.groupCode}</div>
                      <small className="text-muted">{item.groupName}</small>
                    </td>
                    <td className="small">{item.project}</td>
                    <td className="small">{item.semesterName}</td>
                    <td className="small">{item.committeeName}</td>
                    <td className="small">
                      <div>{item.defenseDate}</div>
                      <div className="text-muted">{item.timeSlot} · {item.location}</div>
                    </td>
                    <td>
                      {ev ? (
                        <span className="fw-bold text-success">{ev.overallScore}</span>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td>
                      {ev ? (
                        <Badge bg={recommendationStyle[ev.recommendation] || 'secondary'} className="rounded-2">
                          {ev.recommendation}
                        </Badge>
                      ) : (
                        <Badge bg="warning" text="dark" className="rounded-2">Not graded</Badge>
                      )}
                    </td>
                    <td className="pe-4 text-end">
                      {ev && (
                        <button
                          type="button"
                          className="btn btn-sm border-0 rounded-3 d-inline-flex align-items-center gap-1 text-white"
                          style={{ backgroundColor: '#103d2b' }}
                          onClick={() => setSelected(item)}
                        >
                          <FaEye size={11} /> View
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {items.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center text-muted py-4">
                    No defense schedules found.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={!!selected} onHide={() => setSelected(null)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">
            Evaluation Detail — {selected?.groupCode}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selected?.evaluation && (
            <>
              <p className="text-muted small mb-3">
                {selected.groupName} · {selected.project} · Committee: {selected.committeeName}
              </p>
              <Row className="g-3 mb-3">
                <Col md={3}>
                  <div className="p-3 rounded-3 bg-light text-center">
                    <div className="text-muted small">Technical</div>
                    <div className="fw-bold fs-5">{selected.evaluation.technicalScore}</div>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 rounded-3 bg-light text-center">
                    <div className="text-muted small">Presentation</div>
                    <div className="fw-bold fs-5">{selected.evaluation.presentationScore}</div>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 rounded-3 bg-light text-center">
                    <div className="text-muted small">Innovation</div>
                    <div className="fw-bold fs-5">{selected.evaluation.innovationScore}</div>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 rounded-3 bg-success bg-opacity-10 text-center">
                    <div className="text-muted small">Overall</div>
                    <div className="fw-bold fs-5 text-success">{selected.evaluation.overallScore}</div>
                  </div>
                </Col>
              </Row>
              <div className="mb-2">
                <strong>Recommendation: </strong>
                <Badge bg={recommendationStyle[selected.evaluation.recommendation] || 'secondary'}>
                  {selected.evaluation.recommendation}
                </Badge>
              </div>
              <div>
                <strong>Feedback:</strong>
                <p className="text-muted small mt-1 mb-0">
                  {selected.evaluation.feedback || 'No feedback provided.'}
                </p>
              </div>
            </>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default AdminEvaluations;

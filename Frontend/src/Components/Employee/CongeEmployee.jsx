import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Button,
  Table,
  Modal,
  Form,
  Alert,
  Card,
  Container,
} from "react-bootstrap";
import "../../css/leaveEmployee.css";

const CongeEmployee = () => {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [currentLeave, setCurrentLeave] = useState(null);
  const [newLeave, setNewLeave] = useState({
    startDate: "",
    endDate: "",
    reason: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  // Fetch Leave Requests
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .get("http://localhost:8080/api/users/leaves/my-leaves", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => setLeaveRequests(response.data))
        .catch(() => setError("Failed to fetch leave requests."));
    }
  }, []);

  // Create Leave Request
  const handleCreateLeave = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .post(
          "http://localhost:8080/api/users/leaves/create",
          newLeave,
          { headers: { Authorization: `Bearer ${token}` } }
        )
        .then((response) => {
          setLeaveRequests((prev) => [...prev, response.data]);
          setSuccess("Leave request created successfully.");
          setError(null);
          setNewLeave({ startDate: "", endDate: "", reason: "" });
          setShowCreateModal(false);
        })
        .catch(() => setError("Failed to create leave request."));
    }
  };

  // Update Leave Request
  const handleUpdateLeave = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (token && currentLeave) {
      axios
        .put(
          `http://localhost:8080/api/users/leaves/update/${currentLeave.id}`,
          newLeave,
          { headers: { Authorization: `Bearer ${token}` } }
        )
        .then((response) => {
          setLeaveRequests((prev) =>
            prev.map((leave) =>
              leave.id === currentLeave.id ? response.data : leave
            )
          );
          setSuccess("Leave request updated successfully.");
          setError(null);
          setShowUpdateModal(false);
        })
        .catch(() => setError("Failed to update leave request."));
    }
  };

  // Delete Leave Request
  const handleDeleteLeave = (id) => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .delete(`http://localhost:8080/api/users/leaves/delete/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          setLeaveRequests((prev) => prev.filter((leave) => leave.id !== id));
          setSuccess("Leave request deleted successfully.");
          setError(null);
        })
        .catch(() => setError("Failed to delete leave request."));
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow-lg">
        <Card.Header
          style={{
            background: "#1976d2",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <h2>Leave Management</h2>
        </Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <div className="text-center mt-4">
            <Button
              style={{
                background: "linear-gradient(to right, #1976d2, #42a5f5)",
                border: "none",
              }}
              onClick={() => setShowCreateModal(true)}
            >
              Create a Leave Request
            </Button>
          </div>

          <h4 className="mt-4">My Leave Requests</h4>
          {leaveRequests.length === 0 ? (
            <p className="text-muted">No leave requests found.</p>
          ) : (
            <Table striped bordered hover className="mt-3">
              <thead>
                <tr>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map((leave) => (
                  <tr key={leave.id}>
                    <td>{leave.startDate}</td>
                    <td>{leave.endDate}</td>
                    <td>{leave.reason}</td>
                    <td>{leave.status}</td>
                    <td>
                      {leave.status === "PENDING" && (
                        <>
                          <Button
                            style={{
                              background:
                                "linear-gradient(to right, #1976d2, #42a5f5)",
                              border: "none",
                            }}
                            size="sm"
                            className="me-2"
                            onClick={() => {
                              setCurrentLeave(leave);
                              setNewLeave({
                                startDate: leave.startDate,
                                endDate: leave.endDate,
                                reason: leave.reason,
                              });
                              setShowUpdateModal(true);
                            }}
                          >
                            Edit
                          </Button>
                          <Button
                            style={{
                              background: "linear-gradient(to right, #d32f2f, #f44336)",
                              border: "none",
                            }}
                            size="sm"
                            onClick={() => handleDeleteLeave(leave.id)}
                          >
                            Delete
                          </Button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Create Modal */}
      <Modal
        show={showCreateModal}
        onHide={() => setShowCreateModal(false)}
        centered
      >
        <Modal.Header closeButton style={{ background: "#1976d2", color: "#fff" }}>
          <Modal.Title>Create Leave Request</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleCreateLeave}>
            <Form.Group className="mb-3">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                type="date"
                value={newLeave.startDate}
                onChange={(e) =>
                  setNewLeave({ ...newLeave, startDate: e.target.value })
                }
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                type="date"
                value={newLeave.endDate}
                onChange={(e) =>
                  setNewLeave({ ...newLeave, endDate: e.target.value })
                }
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Reason</Form.Label>
              <Form.Control
                as="textarea"
                value={newLeave.reason}
                onChange={(e) =>
                  setNewLeave({ ...newLeave, reason: e.target.value })
                }
                required
              />
            </Form.Group>
            <Button
              style={{
                background: "linear-gradient(to right, #1976d2, #42a5f5)",
                border: "none",
              }}
              type="submit"
              className="w-100"
            >
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Edit Modal */}
      <Modal
        show={showUpdateModal}
        onHide={() => setShowUpdateModal(false)}
        centered
      >
        <Modal.Header closeButton style={{ background: "#1976d2", color: "#fff" }}>
          <Modal.Title>Edit Leave Request</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleUpdateLeave}>
            <Form.Group className="mb-3">
              <Form.Label>Start Date</Form.Label>
              <Form.Control
                type="date"
                value={newLeave.startDate}
                onChange={(e) =>
                  setNewLeave({ ...newLeave, startDate: e.target.value })
                }
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>End Date</Form.Label>
              <Form.Control
                type="date"
                value={newLeave.endDate}
                onChange={(e) =>
                  setNewLeave({ ...newLeave, endDate: e.target.value })
                }
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Reason</Form.Label>
              <Form.Control
                as="textarea"
                value={newLeave.reason}
                onChange={(e) =>
                  setNewLeave({ ...newLeave, reason: e.target.value })
                }
                required
              />
            </Form.Group>
            <Button
              style={{
                background: "linear-gradient(to right, #1976d2, #42a5f5)",
                border: "none",
              }}
              type="submit"
              className="w-100"
            >
              Update
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default CongeEmployee;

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

const AttendanceEmployee = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [currentAttendance, setCurrentAttendance] = useState(null);
  const [newAttendance, setNewAttendance] = useState({
    date: "",
    status: "",
    hoursWorked: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  // Fetch Attendance Records
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .get("http://localhost:8080/api/users/timesheet/my-timesheets", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => setAttendanceRecords(response.data))
        .catch(() => setError("Failed to fetch attendance records."));
    }
  }, []);

  // Create Attendance Record
  const handleCreateAttendance = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .post(
          "http://localhost:8080/api/users/timesheet/create",
          newAttendance,
          { headers: { Authorization: `Bearer ${token}` } }
        )
        .then((response) => {
          setAttendanceRecords((prev) => [...prev, response.data]);
          setSuccess("Attendance record created successfully.");
          setError(null);
          setNewAttendance({ date: "", status: "", hoursWorked: "" });
          setShowCreateModal(false);
        })
        .catch(() => setError("Failed to create attendance record."));
    }
  };

  // Update Attendance Record
  const handleUpdateAttendance = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (token && currentAttendance) {
      axios
        .put(
          `http://localhost:8080/api/users/timesheet/${currentAttendance.id}`,
          newAttendance,
          { headers: { Authorization: `Bearer ${token}` } }
        )
        .then((response) => {
          setAttendanceRecords((prev) =>
            prev.map((attendance) =>
              attendance.id === currentAttendance.id ? response.data : attendance
            )
          );
          setSuccess("Attendance record updated successfully.");
          setError(null);
          setShowUpdateModal(false);
        })
        .catch(() => setError("Failed to update attendance record."));
    }
  };

  // Delete Attendance Record
  const handleDeleteAttendance = (id) => {
    const token = localStorage.getItem("token");
    if (token) {
      axios
        .delete(`http://localhost:8080/api/users/timesheet/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          setAttendanceRecords((prev) => prev.filter((attendance) => attendance.id !== id));
          setSuccess("Attendance record deleted successfully.");
          setError(null);
        })
        .catch(() => setError("Failed to delete attendance record."));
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
          <h2>Attendance Management</h2>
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
              Create Attendance Record
            </Button>
          </div>

          <h4 className="mt-4">My Attendance Records</h4>
          {attendanceRecords.length === 0 ? (
            <p className="text-muted">No attendance records found.</p>
          ) : (
            <Table striped bordered hover className="mt-3">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Hours Worked</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.map((attendance) => (
                  <tr key={attendance.id}>
                    <td>{attendance.date}</td>
                    <td>{attendance.hoursWorked}</td>
                    <td>{attendance.status}</td>
                    <td>
                      {attendance.status === "PENDING" && (
                        <>
                          <Button
                            style={{
                              background: "linear-gradient(to right, #1976d2, #42a5f5)",
                              border: "none",
                            }}
                            size="sm"
                            className="me-2"
                            onClick={() => {
                              setCurrentAttendance(attendance);
                              setNewAttendance({
                                date: attendance.date,
                                status: attendance.status,
                                hoursWorked: attendance.hoursWorked,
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
                            onClick={() => handleDeleteAttendance(attendance.id)}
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
          <Modal.Title>Create Attendance Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleCreateAttendance}>
            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={newAttendance.date}
                onChange={(e) =>
                  setNewAttendance({ ...newAttendance, date: e.target.value })
                }
                required
              />
            
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Hours Worked</Form.Label>
              <Form.Control
                as="textarea"
                value={newAttendance.hoursWorked}
                onChange={(e) =>
                  setNewAttendance({ ...newAttendance, hoursWorked: e.target.value })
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
          <Modal.Title>Edit Attendance Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleUpdateAttendance}>
            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={newAttendance.date}
                onChange={(e) =>
                  setNewAttendance({ ...newAttendance, date: e.target.value })
                }
                required
              />
            
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Hours Worked</Form.Label>
              <Form.Control
                as="textarea"
                value={newAttendance.hoursWorked}
                onChange={(e) =>
                  setNewAttendance({ ...newAttendance, hoursWorked: e.target.value })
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

export default AttendanceEmployee;

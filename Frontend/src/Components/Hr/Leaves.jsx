import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../css/leave.css";

const PendingLeaveRequests = () => {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPendingLeaveRequests = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("You must be logged in to access this page.");
          return;
        }

        const response = await axios.get("http://localhost:8080/api/hr/leaves/pending", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setLeaveRequests(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching leave requests:", err);
        setError("An error occurred while fetching the leave requests.");
        setLoading(false);
      }
    };

    fetchPendingLeaveRequests();
  }, []);

  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in to approve or reject a leave request.");
        return;
      }

      await axios.put(
        `http://localhost:8080/api/hr/leaves/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update the local state to reflect the change
      setLeaveRequests(leaveRequests.filter((request) => request.id !== id));
      alert("Leave request approved.");
    } catch (err) {
      console.error("Error approving the request:", err);
      setError("An error occurred while approving the request.");
    }
  };

  const handleReject = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in to approve or reject a leave request.");
        return;
      }

      await axios.put(
        `http://localhost:8080/api/hr/leaves/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update the local state to reflect the change
      setLeaveRequests(leaveRequests.filter((request) => request.id !== id));
      alert("Leave request rejected.");
    } catch (err) {
      console.error("Error rejecting the request:", err);
      setError("An error occurred while rejecting the request.");
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="leave-requests-container">
      <h3 className="page-title">Pending Leave Requests</h3>

      {leaveRequests.length === 0 ? (
        <div className="no-requests">No pending requests.</div>
      ) : (
        <div className="table-container">
          <table className="leave-requests-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User Name</th>
                <th>Dates</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {leaveRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.id}</td>
                  <td>{request.userFullName}</td>
                  <td>{`${request.startDate} - ${request.endDate}`}</td>
                  <td>{request.reason}</td>
                  <td>{request.status}</td>
                  <td>
                    <button
                      className="action-btn accept-btn"
                      onClick={() => handleApprove(request.id)}
                    >
                      Approve
                    </button>
                    <button
                      className="action-btn reject-btn"
                      onClick={() => handleReject(request.id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PendingLeaveRequests;

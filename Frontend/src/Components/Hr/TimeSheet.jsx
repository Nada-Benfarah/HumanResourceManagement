import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../css/timeSheet.css";
import { AiFillCheckCircle, AiFillCloseCircle } from "react-icons/ai";

const Timesheet = () => {
  const [timesheets, setTimesheets] = useState([]);
  const [loading, setLoading] = useState(true);

  // API URL (replace with your own backend URL)
  const API_URL = "http://localhost:8080/api/hr/timesheet/all";

  // Fetch timesheets
  const getAllTimesheets = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("You must be logged in to access timesheets");
        return;
      }

      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTimesheets(response.data);
    } catch (error) {
      console.error("Error fetching timesheets:", error);
    } finally {
      setLoading(false);
    }
  };

  // Approve timesheet
  const approveTimesheet = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("You must be logged in to approve timesheets");
        return;
      }

      await axios.put(
        `http://localhost:8080/api/hr/timesheet/${id}/validate?status=APPROVED`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTimesheets(
        timesheets.map((timesheet) =>
          timesheet.id === id ? { ...timesheet, status: "APPROVED" } : timesheet
        )
      );
    } catch (error) {
      console.error("Error approving timesheet:", error);
    }
  };

  // Reject timesheet
  const rejectTimesheet = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("You must be logged in to reject timesheets");
        return;
      }

      await axios.put(
        `http://localhost:8080/api/hr/timesheet/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTimesheets(
        timesheets.map((timesheet) =>
          timesheet.id === id ? { ...timesheet, status: "REJECTED" } : timesheet
        )
      );
    } catch (error) {
      console.error("Error rejecting timesheet:", error);
    }
  };

  // Fetch timesheets on component mount
  useEffect(() => {
    getAllTimesheets();
  }, []);

  // Loading state
  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="timesheet-container">
      <h1 className="timesheet-title">Timesheet Management</h1>
      <div className="timesheet-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Hours Worked</th>
              <th>Status</th>
              <th>User Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {timesheets.map((timesheet) => (
              <tr key={timesheet.id}>
                <td>{timesheet.id}</td>
                <td>{timesheet.date}</td>
                <td>{timesheet.hoursWorked}</td>
                <td className={`status ${timesheet.status.toLowerCase()}`}>
                  {timesheet.status}
                </td>
                <td>{timesheet.userFullName}</td>
                <td className="actions">
                  {timesheet.status === "PENDING" && (
                    <>
                      <button
                        className="approve-btn"
                        onClick={() => approveTimesheet(timesheet.id)}
                      >
                        <AiFillCheckCircle /> Approve
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => rejectTimesheet(timesheet.id)}
                      >
                        <AiFillCloseCircle /> Reject
                      </button>
                    </>
                  )}
                  {timesheet.status !== "PENDING" && <span>{timesheet.status}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Timesheet;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../css/employee.css";

const Employee = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("You must be logged in to access this page.");
          navigate("/adminlogin");
          return;
        }

        const response = await axios.get("http://localhost:8080/api/hr/employees/all", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setEmployees(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching employees:", err);
        if (err.response && err.response.status === 401) {
          localStorage.removeItem("token");
          setError("Your session has expired. Please log in again.");
          navigate("/adminlogin");
        } else {
          setError("An error occurred while fetching employees.");
        }
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [navigate]);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in to perform this action.");
        return;
      }

      await axios.delete(`http://localhost:8080/api/hr/employees/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEmployees(employees.filter((employee) => employee.id !== id));
    } catch (err) {
      console.error("Error deleting employee:", err);
      setError("An error occurred while deleting the employee.");
    }
  };

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="employee-container px-5 mt-3">
      <div className="d-flex justify-content-center">
        <h3>Employee List</h3>
      </div>
      {/* Button to add a new employee */}
      <Link to="/dashboard/add_employee" className="btn btn-success mt-3">
        Add Employee
      </Link>

      {employees.length === 0 ? (
        <p className="no-data">No employees found.</p>
      ) : (
        <table className="employee-table mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>CIN</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.firstname}</td>
                <td>{employee.lastname}</td>
                <td>{employee.cin}</td>
                <td>{employee.email}</td>
                <td>{employee.role}</td>
                <td>
                  {/* Redirect to the edit page with the employee ID */}
                  <button
                    className="edit-btn"
                    onClick={() => navigate(`/dashboard/edit_employee/${employee.id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Employee;

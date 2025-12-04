import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import "../../css/editEmployee.css";

const EditEmployee = () => {
  const [employee, setEmployee] = useState({
    firstname: "",
    lastname: "",
    role: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams(); // ID parameter from URL
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("You must be logged in to access this page.");
          navigate("/adminlogin");
          return;
        }

        const response = await axios.get(`http://localhost:8080/api/hr/employees/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setEmployee(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching employee:", err);
        setError("An error occurred while fetching the employee.");
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id, navigate]);

  const handleSubmit = async (values) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("You must be logged in to perform this action.");
        return;
      }

      const response = await axios.put(
        `http://localhost:8080/api/hr/employees/${id}`,
        values,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        navigate("/dashboard/employee"); // Redirect after update
      }
    } catch (err) {
      console.error("Error updating employee:", err);
      setError("An error occurred while updating the employee.");
    }
  };

  // Function to cancel and redirect
  const handleCancel = () => {
    navigate("/dashboard/employee"); // Redirect to the employees page
  };

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="edit-employee-container">
      <h3>Edit Employee</h3>
      <Formik
        initialValues={employee}
        validationSchema={Yup.object({
          firstname: Yup.string()
            .required("First name is required")
            .min(2, "First name must be at least 2 characters"),
          lastname: Yup.string()
            .required("Last name is required")
            .min(2, "Last name must be at least 2 characters"),
          role: Yup.string().required("Role is required"),
        })}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        <Form className="edit-employee-form">
          <div className="form-group">
            <label>First Name</label>
            <Field
              type="text"
              name="firstname"
              className="form-control"
            />
            <ErrorMessage name="firstname" component="div" className="error-message" />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <Field
              type="text"
              name="lastname"
              className="form-control"
            />
            <ErrorMessage name="lastname" component="div" className="error-message" />
          </div>
          <div className="form-group">
            <label>Role</label>
            <Field as="select" name="role" className="form-control">
              <option value="EMPLOY">EMPLOYEE</option>
              <option value="HR">HR</option>
            </Field>
            <ErrorMessage name="role" component="div" className="error-message" />
          </div>
          <div className="form-group text-center">
            <button type="submit" className="btn mt-3">Update</button>
            <button
              type="button"
              className="btn mt-3 ml-2"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default EditEmployee;

import React from "react";
import { useFormik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup"; // For field validation
import "../../css/editEmployee.css";

const AddEmployee = () => {
  const navigate = useNavigate();

  // Initialize Formik with validation and error handling
  const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      cin: "",
      email: "",
      password: "",
      confirmationPassword: "",
    },
    validationSchema: Yup.object({
      firstname: Yup.string().required("First name is required."),
      lastname: Yup.string().required("Last name is required."),
      cin: Yup.number().required("CIN is required."),
      email: Yup.string()
        .email("Invalid email.")
        .required("Email is required."),
      password: Yup.string()
        .min(12, "Password must be at least 12 characters long.")
        .matches(/[A-Z]/, "Password must contain an uppercase letter.")
        .matches(/\d/, "Password must contain a number.")
        .matches(/[@$!%*?&. ]/, "Password must contain a special character.")
        .required("Password is required."),
      confirmationPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords do not match.")
        .required("Password confirmation is required."),
    }),
    onSubmit: (values) => {
      // Check for token in localStorage
      const token = localStorage.getItem("token");
      if (!token) {
        formik.setStatus("You need to be logged in to add an employee.");
        return;
      }

      // Prepare data to send to the backend
      const data = {
        firstname: values.firstname,
        lastname: values.lastname,
        cin: values.cin,
        email: values.email,
        password: values.password,
        confirmationPassword: values.confirmationPassword,
      };

      // Send API request to add an employee with token in headers
      axios
        .post("http://localhost:8080/api/hr/employees/create", data, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((result) => {
          if (result.data.token) {
            navigate("/dashboard/employee");
          } else {
            formik.setStatus(result.data.error || "An error occurred.");
          }
        })
        .catch((err) => {
          if (err.response && err.response.status === 401) {
            localStorage.removeItem("jwt_token");
            formik.setStatus("Your session has expired. Please log in again.");
            navigate("/login");
          } else {
            formik.setStatus("An error occurred while adding the employee.");
          }
        });
    },
  });

  const handleCancel = () => {
    navigate("/dashboard/employee"); // Redirect to desired location
  };

  return (
    <div className="d-flex justify-content-center align-items-center mt-3">
      <div className="p-3 rounded w-50 border">
        <h3 className="text-center">Add Employee</h3>
        <form className="row g-1" onSubmit={formik.handleSubmit}>
          {formik.status && <div className="alert alert-danger">{formik.status}</div>}

          <div className="col-12">
            <label htmlFor="firstname" className="form-label">
              First Name
            </label>
            <input
              type="text"
              id="firstname"
              className="form-control rounded-0"
              placeholder="Enter first name"
              {...formik.getFieldProps("firstname")}
            />
            {formik.touched.firstname && formik.errors.firstname && (
              <div className="error-message">{formik.errors.firstname}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="lastname" className="form-label">
              Last Name
            </label>
            <input
              type="text"
              id="lastname"
              className="form-control rounded-0"
              placeholder="Enter last name"
              {...formik.getFieldProps("lastname")}
            />
            {formik.touched.lastname && formik.errors.lastname && (
              <div className="error-message">{formik.errors.lastname}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="cin" className="form-label">
              CIN
            </label>
            <input
              type="number"
              id="cin"
              className="form-control rounded-0"
              placeholder="Enter CIN"
              {...formik.getFieldProps("cin")}
            />
            {formik.touched.cin && formik.errors.cin && (
              <div className="error-message">{formik.errors.cin}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-control rounded-0"
              placeholder="Enter email"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="error-message">{formik.errors.email}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control rounded-0"
              placeholder="Enter password"
              {...formik.getFieldProps("password")}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="error-message">{formik.errors.password}</div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="confirmationPassword" className="form-label">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmationPassword"
              className="form-control rounded-0"
              placeholder="Confirm password"
              {...formik.getFieldProps("confirmationPassword")}
            />
            {formik.touched.confirmationPassword && formik.errors.confirmationPassword && (
              <div className="error-message">{formik.errors.confirmationPassword}</div>
            )}
          </div>

          <div className="form-group text-center">
            <button type="submit" className="btn mt-3">Add</button>
            <button
              type="button"
              className="btn mt-3 ml-2"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;

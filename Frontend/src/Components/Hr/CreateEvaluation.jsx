import React from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import "../../css/CreateEvaluation.css";

const CreateEvaluation = () => {
  const navigate = useNavigate();
  const API_URL = "http://localhost:8080/api/hr/evaluations";

  const initialValues = {
    userId: "",
    evaluationDate: "",
    period: "",
    score: "",
    comments: "",
  };

  const validationSchema = Yup.object({
    userId: Yup.string().required("User ID is required"),
    evaluationDate: Yup.date().required("Evaluation date is required"),
    period: Yup.string().required("Period is required"),
    score: Yup.number()
      .required("Score is required")
      .min(0, "Score must be at least 0")
      .max(100, "Score must be at most 100"),
    comments: Yup.string().max(500, "Comments must be less than 500 characters"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("You need to be logged in to create an evaluation");
        return;
      }

      await axios.post(`${API_URL}/create`, values, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      navigate("/dashboard/evaluation");
    } catch (error) {
      console.error("Error while creating the evaluation:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="create-evaluation-container">
      <h1>Create a New Evaluation</h1>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="evaluation-form">
            <div className="form-group">
              <label htmlFor="userId">User ID:</label>
              <Field type="text" name="userId" className="form-control" />
              <ErrorMessage name="userId" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="evaluationDate">Evaluation Date:</label>
              <Field type="date" name="evaluationDate" className="form-control" />
              <ErrorMessage name="evaluationDate" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="period">Period:</label>
              <Field type="text" name="period" className="form-control" />
              <ErrorMessage name="period" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="score">Score:</label>
              <Field type="number" name="score" className="form-control" />
              <ErrorMessage name="score" component="div" className="error-message" />
            </div>

            <div className="form-group">
              <label htmlFor="comments">Comments:</label>
              <Field as="textarea" name="comments" className="form-control" />
              <ErrorMessage name="comments" component="div" className="error-message" />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                Add
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/dashboard/evaluation")}
              >
                Cancel
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CreateEvaluation;

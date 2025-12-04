import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const EditEvaluation = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [initialValues, setInitialValues] = useState(null);
    const [error, setError] = useState("");

    const API_URL = `http://localhost:8080/api/hr/evaluations/${id}`;

    useEffect(() => {
        const fetchEvaluationData = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    console.error("You must be logged in to edit an evaluation");
                    return;
                }

                const response = await axios.get(API_URL, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const evaluation = response.data;
                setInitialValues({
                    userId: evaluation.userId,
                    evaluationDate: evaluation.evaluationDate,
                    period: evaluation.period,
                    score: evaluation.score,
                    comments: evaluation.comments,
                });
            } catch (error) {
                console.error("Error loading data:", error);
                setError("Unable to load data.");
            }
        };

        fetchEvaluationData();
    }, [id]);

    const validationSchema = Yup.object().shape({
        userId: Yup.number().required("User ID is required."),
        evaluationDate: Yup.date().required("Evaluation date is required."),
        period: Yup.string().required("Period is required."),
        score: Yup.number()
            .min(0, "Score must be positive.")
            .max(100, "Score cannot exceed 100.")
            .required("Score is required."),
        comments: Yup.string().max(500, "Comments must not exceed 500 characters."),
    });

    const handleSubmit = async (values) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                console.error("You must be logged in to update an evaluation");
                return;
            }

            await axios.put(API_URL, values, {
                headers: { Authorization: `Bearer ${token}` },
            });

            navigate("/dashboard/evaluation");
        } catch (error) {
            console.error("Error updating evaluation:", error);
            setError("An error occurred.");
        }
    };

    if (!initialValues) {
        return <p>Loading data...</p>;
    }

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">Edit Evaluation</h1>
            {error && <p className="text-danger">{error}</p>}
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                <Form className="p-4 shadow rounded bg-light">
                    <div className="mb-3">
                        <label className="form-label">User ID:</label>
                        <Field name="userId" type="number" className="form-control" />
                        <ErrorMessage name="userId" component="div" className="text-danger" />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Evaluation Date:</label>
                        <Field name="evaluationDate" type="date" className="form-control" />
                        <ErrorMessage name="evaluationDate" component="div" className="text-danger" />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Period:</label>
                        <Field name="period" type="text" className="form-control" />
                        <ErrorMessage name="period" component="div" className="text-danger" />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Score:</label>
                        <Field name="score" type="number" className="form-control" />
                        <ErrorMessage name="score" component="div" className="text-danger" />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Comments:</label>
                        <Field name="comments" as="textarea" rows="4" className="form-control" />
                        <ErrorMessage name="comments" component="div" className="text-danger" />
                    </div>

                    <div className="d-flex justify-content-between">
                        <button type="submit" className="btn btn-primary">
                            Update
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
            </Formik>
        </div>
    );
};

export default EditEvaluation;

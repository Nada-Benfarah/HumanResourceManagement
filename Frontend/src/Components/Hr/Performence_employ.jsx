import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "../../css/evaluationList.css";

const EvaluationList = () => {
    const [evaluations, setEvaluations] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_URL = 'http://localhost:8080/api/hr/evaluations';

    const getAllEvaluations = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                console.error('You must be logged in to access the evaluations');
                return;
            }

            const response = await axios.get(`${API_URL}/all`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setEvaluations(response.data);
        } catch (error) {
            console.error('Error fetching evaluations:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this evaluation?');
        if (confirmDelete) {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    console.error('You must be logged in to delete an evaluation');
                    return;
                }

                await axios.delete(`${API_URL}/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                getAllEvaluations();
            } catch (error) {
                console.error('Error deleting the evaluation:', error);
            }
        }
    };

    useEffect(() => {
        getAllEvaluations();
    }, []);

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="evaluation-container">
            <h1 className="title">Evaluation List</h1>

            <div className="actions">
                <button className="add-button">
                    <Link to="/dashboard/create-evaluation" className="link">
                        Add Evaluation
                    </Link>
                </button>
            </div>

            <table className="evaluation-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Period</th>
                        <th>Score</th>
                        <th>Comments</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {evaluations.map((evaluation) => (
                        <tr key={evaluation.id}>
                            <td>{evaluation.id}</td>
                            <td>{evaluation.userFullName}</td>
                            <td>{evaluation.period}</td>
                            <td>{evaluation.score}</td>
                            <td>{evaluation.comments}</td>
                            <td>
                                <button className="edit-button">
                                    <Link to={`/dashboard/edit-evaluation/${evaluation.id}`} className="link">
                                        Edit
                                    </Link>
                                </button>
                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(evaluation.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EvaluationList;

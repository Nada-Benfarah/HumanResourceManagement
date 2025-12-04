import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Card, Table, Alert } from "react-bootstrap";

const EvaluationEmployee = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvaluations = async () => {
      try {
        const token = localStorage.getItem("token"); // Assurez-vous que le token JWT est stocké
        const response = await axios.get(
          "http://localhost:8080/api/users/evaluations/my-evaluation",
          {
            headers: {
              Authorization: `Bearer ${token}`, // Ajout du token dans l'en-tête
            },
          }
        );
        setEvaluations(response.data);
      } catch (err) {
        setError("Erreur lors de la récupération des évaluations");
      } finally {
        setLoading(false);
      }
    };

    fetchEvaluations();
  }, []);

  if (loading) {
    return <div>Chargement des évaluations...</div>;
  }

  return (
    <Container className="mt-5">
      <Card className="shadow-lg">
        <Card.Header
          style={{ background: "#1976d2", color: "#fff", textAlign: "center" }}
        >
          <h2>My Ratings</h2>
        </Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {evaluations.length === 0 ? (
            <p className="text-muted">Aucune évaluation trouvée.</p>
          ) : (
            <Table striped bordered hover className="mt-3">
              <thead>
                <tr>
                  <th>Periode</th>
                  <th>Score</th>
                  <th>Comments</th>
                </tr>
              </thead>
              <tbody>
                {evaluations.map((evaluation) => (
                  <tr key={evaluation.id}>
                    <td>{evaluation.period}</td>
                    <td>{evaluation.score}</td>
                    <td>{evaluation.comments}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default EvaluationEmployee;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Card, Button, Container, Row, Col, Alert, ListGroup } from "react-bootstrap";

const Profile = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Vérifier si l'utilisateur est connecté
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login"); // Rediriger vers la page de connexion si pas de token
    } else {
      // Récupérer les informations de l'utilisateur connecté
      axios
        .get("http://localhost:8080/api/users/info", {
          headers: {
            Authorization: `Bearer ${token}`, // Ajouter le token dans les headers pour l'authentification
          },
        })
        .then((response) => {
          setUserInfo(response.data); // Stocker les informations de l'utilisateur dans l'état
        })
        .catch((err) => {
          setError("Une erreur est survenue lors de la récupération des informations.");
          console.error(err);
        });
    }
  }, [navigate]);

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col lg={6} md={8} sm={12}>
          <Card className="shadow-lg">
            <Card.Header
              style={{
                backgroundColor: "#1976d2",
                color: "#fff",
                textAlign: "center",
              }}
            >
              <h4>My Profil </h4>
            </Card.Header>
            <Card.Body>
              {error && <Alert variant="danger">{error}</Alert>}

              {userInfo ? (
                <div>
                  <ListGroup variant="flush">
                    <ListGroup.Item>
                      <strong>ID :</strong> {userInfo.id}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>FIrst Name :</strong> {userInfo.firstname}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Last Name :</strong> {userInfo.lastname}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Email :</strong> {userInfo.email}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>CIN :</strong> {userInfo.cin}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Leave Balence :</strong> {userInfo.leaveBalance}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>Role :</strong> {userInfo.role}
                    </ListGroup.Item>
                  </ListGroup>
                </div>
              ) : (
                <p>Chargement des informations...</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;

import React, { useState, useEffect } from "react";
import "./style.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  axios.defaults.withCredentials = true;

  // Vérifier si l'utilisateur est déjà connecté
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Décodage du token JWT en Base64
        const payloadBase64 = token.split('.')[1]; // Le payload est la deuxième partie du token
        const payload = JSON.parse(atob(payloadBase64)); // Décodage de la partie payload

        const role = payload.role; // Récupérer le rôle du token décodé
        // Rediriger vers le bon tableau de bord en fonction du rôle
        if (role === "HR") {
          navigate("/dashboard");
        } else if (role === "EMPLOY") {
          navigate("/dashboard_empl");
        } else if (role === "ADMIN") {
          navigate("/dashboard_admin");
        }
      } catch (error) {
        console.log("Token invalide ou expiré");
        localStorage.removeItem('token'); // Supprimer le token si il est invalide
      }
    }
  }, [navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validation des champs (email et mot de passe)
    if (!values.email || !values.password) {
      setError("Please enter both email and password.");
      return;
    }

    // Validation du format de l'email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(values.email)) {
      setError("Invalid email format.");
      return;
    }

    // Envoi de la requête de connexion
    axios
      .post("http://localhost:8080/api/auth/login", values)
      .then((result) => {
        console.log(result); // Afficher la réponse dans la console
        if (result.data.token) {
          localStorage.setItem('token', result.data.token); // Sauvegarder le token

          // Décodage du token JWT en Base64
          const token = result.data.token;
          const payloadBase64 = token.split('.')[1]; // Le payload est la deuxième partie du token
          const payload = JSON.parse(atob(payloadBase64)); // Décodage de la partie payload

          const role = payload.role; // Récupérer le rôle de l'utilisateur depuis le payload

          // Rediriger vers le bon tableau de bord en fonction du rôle
          if (role === "HR") {
            navigate("/dashboard");
          } else if (role === "EMPLOY") {
            navigate("/dashboard_empl");
          }/* else if (role === "ADMIN") {
            navigate("/dashboard_admin");
          }*/ else {
            setError("Invalid role.");
          }
        } else {
          setError("Invalid credentials or token expired.");
        }
      })
      .catch((err) => {
        console.log(err);
        setError("An error occurred during login.");
      });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 loginPage">
      <div className="p-3 rounded w-25 border loginForm">
        <div className="text-danger">{error && error}</div>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Email:</strong>
            </label>
            <input
              type="email"
              autoComplete="off"
              placeholder="Enter Email"
              name="email"
              id="email"
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              className="form-control rounded-0"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password">
              <strong>Password:</strong>
            </label>
            <input
              type="password"
              autoComplete="off"
              placeholder="Enter Password"
              name="password"
              id="password"
              onChange={(e) => setValues({ ...values, password: e.target.value })}
              className="form-control rounded-0"
            />
          </div>
          <button className="btn btn-success w-100 rounded-0">Log in</button>
          <div className="mb-3">
            <input type="checkbox" name="tick" id="tick" className="me-2" />
            <label htmlFor="password">
              You agree with terms & conditions
            </label>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import axios from "axios";
import "../../css/dashboardEmployee.css"; // Importer le fichier CSS personnalisé

const Dashboard_empl = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null); // Pour gérer l'état du sous-menu
  axios.defaults.withCredentials = true;

  const handleLogout = () => {
    const token = localStorage.getItem("jwtToken"); // Get JWT token from storage

    axios
      .post(
        "http://localhost:8080/api/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`, // Pass token in the header
          },
        }
      )
      .then((result) => {
        if (result.status === 200) {
          localStorage.removeItem("token"); // Remove token from local storage
          navigate("/adminLogin"); // Redirect to login page
        } else {
          alert(result.data.Error);
        }
      })
      .catch((err) => {
        console.error(err);
        alert("An error occurred during logout.");
      });
  };

  // Fonction pour gérer l'ouverture des sous-menus
  const toggleSubMenu = (menuName) => {
    if (activeMenu === menuName) {
      setActiveMenu(null); // Fermer si le menu est déjà ouvert
    } else {
      setActiveMenu(menuName); // Ouvrir le sous-menu
    }
  };

  return (
    <div className="dashboard-background">
      <div className="dashboard-empl-container">
        <div className="row flex-nowrap">
          <div className="col-auto col-md col-xl-2 px-sm-2 px-0 bg-dark">
            <div className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-2 text-white min-vh-100">
              <Link
                to="/dashboard_empl"
                className="d-flex align-items-center pd-3 mb-md-1 mt-md-3 me-md-auto text-white text-decoration-none"
              >
                <span className="fs-5 fw-bolder d-none d-sm-inline">Employee Menu</span>
              </Link>

              <ul className="nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start" id="menu">
                <li className="w-100">
                  <Link to="/dashboard_empl" className="nav-link text-white px-0 align-middle">
                    <i className="fs-4 bi-house-door ms-2"></i>
                    <span className="ms-2 d-none d-sm-inline">Employee Dashboard</span>
                  </Link>
                </li>

                

                <li className="w-100">
                    <Link to="/dashboard_empl/leaveEmployee" className="nav-link px-0 align-middle text-white">
                      <i className="fs-5 bi-calendar ms-2"></i> 
                      <span className="ms-2 d-none d-sm-inline">Leaves</span>
                    </Link>
                </li> 
                
                <li className="w-100">
                  <Link to="/dashboard_empl/timeSheetEmployee" className="nav-link px-0 align-middle text-white">
                    <i className="fs-4 bi-clock ms-2"></i>
                    <span className="ms-2 d-none d-sm-inline">Attendances</span>
                  </Link>
                </li>

                <li className="w-100">
                  <Link to="/dashboard_empl/evaluationEmployee" className="nav-link px-0 align-middle text-white">
                    <i className="fs-4 bi-star ms-2"></i>
                    <span className="ms-2 d-none d-sm-inline">Evaluation</span>
                  </Link>
                </li>

                <li className="w-100">
                  <Link to="/dashboard_empl/reportingEmployee" className="nav-link px-0 align-middle text-white">
                    <i className="fs-4 bi-bar-chart ms-2"></i>
                    <span className="ms-2 d-none d-sm-inline">Reporting</span>
                  </Link>
                </li>

                <li className="w-100">
                  <Link to="/dashboard_empl/profile" className="nav-link px-0 align-middle text-white">
                    <i className="fs-4 bi-person-circle ms-2"></i>
                    <span className="ms-2 d-none d-sm-inline">Profile</span>
                  </Link>
                </li>

                <li className="w-100" onClick={handleLogout}>
                  <Link className="nav-link px-0 align-middle text-white">
                    <i className="fs-4 bi-box-arrow-right ms-2"></i>
                    <span className="ms-2 d-none d-sm-inline">Logout</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col p-0 m-0">
            <div className="p-2 d-flex justify-content-center shadow">
              <h4>Human Resource Management System</h4>
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard_empl;

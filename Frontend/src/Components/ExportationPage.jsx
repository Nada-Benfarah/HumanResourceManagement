import React, { useState } from "react";
import axios from "axios";
import * as FileSaver from "file-saver";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx"; 

const ExportationPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");

  const exportPresenceReport = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "http://localhost:8080/api/users/timesheet/accepted",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "json", 
        }
      );

      const ws = XLSX.utils.json_to_sheet(response.data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Rapport de Présence");
      
      const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(new Blob([excelFile], { type: "application/octet-stream" }), "rapport_presence.xlsx");
    } catch (err) {
      setError("Erreur lors de l'exportation du rapport de présence");
    } finally {
      setLoading(false);
    }
  };

  const exportPerformanceEvaluation = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "http://localhost:8080/api/users/evaluations/my-evaluation",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "json", 
        }
      );

      const ws = XLSX.utils.json_to_sheet(response.data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Evaluations de Performance");
      
      const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(new Blob([excelFile], { type: "application/octet-stream" }), "evaluations_performance.xlsx");
    } catch (err) {
      setError("Erreur lors de l'exportation des évaluations de performance");
    } finally {
      setLoading(false);
    }
  };

  const exportLeaveReport = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "http://localhost:8080/api/users/leaves/accepted",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "json", 
        }
      );

      const ws = XLSX.utils.json_to_sheet(response.data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Rapport de Congés");
      
      const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(new Blob([excelFile], { type: "application/octet-stream" }), "rapport_conges.xlsx");
    } catch (err) {
      setError("Erreur lors de l'exportation du rapport de congés");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Exportation de Rapports</h1>

      {loading && <p>Chargement en cours...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="export-buttons">
        <button onClick={exportPresenceReport} className="btn btn-primary mb-3">
          Exporter Rapport de Présence (Excel)
        </button>
        <button onClick={exportPerformanceEvaluation} className="btn btn-primary mb-3">
          Exporter Evaluations de Performance (Excel)
        </button>
        <button onClick={exportLeaveReport} className="btn btn-primary mb-3">
          Exporter Rapport de Congés (Excel)
        </button>
      </div>
    </div>
  );
};

export default ExportationPage;

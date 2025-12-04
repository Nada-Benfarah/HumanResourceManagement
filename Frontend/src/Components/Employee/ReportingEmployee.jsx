import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import * as XLSX from 'xlsx'; 
import { saveAs } from 'file-saver';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import '../../css/reportEmployee.css';

// Register necessary Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ReportBarChart = () => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch report data via the API
    const fetchReportData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          'http://localhost:8080/api/users/reports/employee/myReport',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setReportData(response.data);
      } catch (err) {
        setError('Error fetching report data');
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, []);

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
      XLSX.utils.book_append_sheet(wb, ws, "Presence Report");
      
      const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(new Blob([excelFile], { type: "application/octet-stream" }), "presence_report.xlsx");
    } catch (err) {
      setError("Error exporting presence report");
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
      XLSX.utils.book_append_sheet(wb, ws, "Performance Evaluations");
      
      const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(new Blob([excelFile], { type: "application/octet-stream" }), "performance_evaluations.xlsx");
    } catch (err) {
      setError("Error exporting performance evaluations");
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
      XLSX.utils.book_append_sheet(wb, ws, "Leave Report");
      
      const excelFile = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      saveAs(new Blob([excelFile], { type: "application/octet-stream" }), "leave_report.xlsx");
    } catch (err) {
      setError("Error exporting leave report");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading report...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Prepare chart data
  const chartData = {
    labels: ['Hours Worked', 'Evaluations', 'Leave Balance'],
    datasets: [
      {
        label: 'My Performance',
        data: [
          reportData.totalHoursWorked,
          reportData.totalEvaluations,
          reportData.leaveBalance,
        ],
        backgroundColor: [
          '#1976d2',
          '#34baee',
          '#32b0b2',
        ],
        borderColor: [
          '#0d47a1',
          '#3289b2',
          '#2c6e1f',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'User Performance Report',
      },
      tooltip: {
        callbacks: {
          label: function(tooltipItem) {
            return `${tooltipItem.label}: ${tooltipItem.raw}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 5,
        },
      },
    },
  };

  return (
    <div className="report-page">
      <div className="report-header">
        <h2>Performance Report</h2>
        <div className="user-info">
          <div className="user-name">{reportData.userFullName}</div>
          <div className="user-score">
            <span>Average Evaluation Score: </span>
            <strong>{reportData.averageEvaluationScore.toFixed(1)} / 100</strong>
          </div>
        </div>
        
        {/* Export buttons in the report-header */}
        <div className="export-buttons">
          <button onClick={exportPresenceReport} className="btn btn-primary mb-3">
            Export Presence (Excel)
          </button>
          <button onClick={exportPerformanceEvaluation} className="btn btn-primary mb-3">
            Export Evaluations (Excel)
          </button>
          <button onClick={exportLeaveReport} className="btn btn-primary mb-3">
            Export Leave (Excel)
          </button>
        </div>
      </div>

      <div className="graph-section">
        <Bar data={chartData} options={chartOptions} height={250} width={500} />
      </div>
    </div>
  );
};

export default ReportBarChart;

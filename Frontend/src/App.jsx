import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Login from "./Components/Login";
import Dashboard from "./Components/Hr/Dashboard";
import Dashboard_empl from "./Components/Employee/dashboardEmployee";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Employee from "./Components/Hr/Employee";
import Home from "./Components/Home";
import Profile from "./Components/Profile";
import AddCategory from "./Components/Hr/Leaves";
import AddEmployee from "./Components/Hr/AddEmployee";
import EditEmployee from "./Components/Hr/EditEmployee";
import Timesheet from "./Components/Hr/TimeSheet";
import EvaluationList from "./Components/Hr/Performence_employ";
import EditEvaluation from "./Components/Hr/EditEvaluation";
import CreateEvaluation from "./Components/Hr/CreateEvaluation";
import CongeEmployee from "./Components/Employee/CongeEmployee";
import EvaluationEmployee from "./Components/Employee/EvaluationEmployee";
import ReportingEmployee from "./Components/Employee/ReportingEmployee";
import TimeSheetEmployee from "./Components/Employee/TimeSheetEmployee";
import ExportationPage from "./Components/ExportationPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="adminlogin" element={<Login />}></Route>
        <Route path="dashboard" element={<Dashboard />}>
          <Route index element={<Home />}></Route>
          <Route path="employee" element={<Employee />}></Route>
          <Route path="profile" element={<Profile />}></Route>
          <Route path="leaves" element={<AddCategory />}></Route>
          <Route path="add_employee" element={<AddEmployee />}></Route>
          <Route path="edit_employee/:id" element={<EditEmployee />}></Route>
          <Route path="timesheet" element={<Timesheet />}></Route>
          <Route path="evaluation" element={<EvaluationList />}></Route>
          <Route path="create-evaluation" element={<CreateEvaluation />}></Route>
          <Route path="edit-evaluation/:id" element={<EditEvaluation />} />
        </Route>

        <Route path="dashboard_empl" element={<Dashboard_empl />}>
          <Route path="leaveEmployee" element={<CongeEmployee />}></Route>
          <Route path="evaluationEmployee" element={<EvaluationEmployee />}></Route>
          <Route path="reportingEmployee" element={<ReportingEmployee />}></Route>
          <Route path="timeSheetEmployee" element={<TimeSheetEmployee />}></Route>
          <Route path="profile" element={<Profile />}></Route>
          <Route path="exportationPage" element={<ExportationPage />}></Route>




        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

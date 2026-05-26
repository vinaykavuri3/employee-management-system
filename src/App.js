import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EmployeeList from "./components/EmployeeList";
import AddEmployee from "./components/AddEmployee";
import DepartmentList from "./components/DepartmentList";
import RoleList from "./components/RoleList";
import AttendanceList from "./components/AttendanceList";
import PayrollList from "./components/PayrollList";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <header style={{ backgroundColor: "#333", color: "white", padding: "10px" }}>
          <h1>Employee Management System</h1>
          <nav>
            <Link to="/" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Employees</Link>
            <Link to="/add-employee" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Add Employee</Link>
            <Link to="/departments" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Departments</Link>
            <Link to="/roles" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Roles</Link>
            <Link to="/attendance" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Attendance</Link>
            <Link to="/payroll" style={{ color: "white", margin: "0 10px", textDecoration: "none" }}>Payroll</Link>
          </nav>

        </header>
        <main style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/add-employee" element={<AddEmployee />} />
            <Route path="/departments" element={<DepartmentList />} />
            <Route path="/roles" element={<RoleList />} />
            <Route path="/attendance" element={<AttendanceList />} />
            <Route path="/payroll" element={<PayrollList />} />
          </Routes>
        </main>
        <footer style={{ backgroundColor: "#333", color: "white", padding: "20px", textAlign: "center", marginTop: "auto" }}>
          <p>&copy; 2026 Vinay. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
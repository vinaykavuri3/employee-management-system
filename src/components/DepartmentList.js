import React, { useEffect, useState } from "react";
import { getDepartments, addDepartment } from "../services/EmployeeService";
import ActionBlink from "./ActionBlink";

function DepartmentList() {
  const [departments, setDepartments] = useState([]);
  const [newDept, setNewDept] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getDepartments();
      setDepartments(res.data || []);
    } catch (err) {
      console.error("Error loading departments:", err);
setError("Unable to fetch departments data. Please check backend connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newDept.trim()) return;
    try {
      await addDepartment({ departmentName: newDept.trim() });
      setNewDept("");
      await loadDepartments();
    } catch (err) {
      console.error("Error adding department:", err);
      alert("Error adding department. Please try again.");
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Departments</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Departments</h2>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={loadDepartments} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Departments</h2>
      <button onClick={loadDepartments} style={{ padding: "5px 10px", marginBottom: "20px", cursor: "pointer" }}>
        Refresh
      </button>
      <form onSubmit={handleAdd} style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Department Name"
          value={newDept}
          onChange={(e) => setNewDept(e.target.value)}
          required
        />
        <ActionBlink>
          <button type="submit" style={{ padding: "5px 10px" }}>Add Department</button>
        </ActionBlink>
      </form>
      {departments.length === 0 ? (
        <p>No departments found</p>
      ) : (
        <table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Department Name</th>
            </tr>
          </thead>
          <tbody>
            {departments.map(dept => (
              <tr key={dept.departmentId}>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{dept.departmentId}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{dept.departmentName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DepartmentList;


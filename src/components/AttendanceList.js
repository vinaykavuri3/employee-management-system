import React, { useEffect, useState } from "react";
import { getAttendance, addAttendance, getEmployees } from "../services/EmployeeService";
import ActionBlink from "./ActionBlink";


function AttendanceList() {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [newAtt, setNewAtt] = useState({ empId: "", date: "", status: "Present" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [attendanceRes, employeesRes] = await Promise.allSettled([
        getAttendance(),
        getEmployees()
      ]);

      if (attendanceRes.status === 'fulfilled') {
        setAttendance(attendanceRes.value.data || []);
      } else {
        console.error("Error loading attendance:", attendanceRes.reason);
        setError("Unable to fetch attendance data. Please check backend connection and retry.");
      }

      if (employeesRes.status === 'fulfilled') {
        setEmployees(employeesRes.value.data || []);
      } else {
        console.error("Error loading employees:", employeesRes.reason);
      }

    } catch (err) {
      console.error("Unexpected error:", err);
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newAtt.empId || !newAtt.date) {
      alert("Please select employee and date");
      return;
    }
    try {
      await addAttendance(newAtt);
      alert("Attendance added successfully");
      setNewAtt({ empId: "", date: "", status: "Present" });
      await loadData();
    } catch (err) {
      console.error("Error adding attendance:", err);
      alert("Error adding attendance. Please try again.");
    }
  };

  const getEmployeeName = (id) => {
    const emp = employees.find(e => e.empId === id);
    return emp ? emp.name : id;
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Attendance</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Attendance</h2>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={loadData} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Attendance</h2>
      <button onClick={loadData} style={{ padding: "5px 10px", marginBottom: "20px", cursor: "pointer" }}>
        Refresh
      </button>
      <form onSubmit={handleAdd} style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select 
          value={newAtt.empId} 
          onChange={(e) => setNewAtt({ ...newAtt, empId: parseInt(e.target.value) })} 
          required
          disabled={loading}
        >
          <option value="">Select Employee</option>
          {employees.map(emp => (
            <option key={emp.empId} value={emp.empId}>{emp.name}</option>
          ))}
        </select>
        <input
          type="date"
          value={newAtt.date}
          onChange={(e) => setNewAtt({ ...newAtt, date: e.target.value })}
          required
          disabled={loading}
        />
        <select value={newAtt.status} onChange={(e) => setNewAtt({ ...newAtt, status: e.target.value })} disabled={loading}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Leave">Leave</option>
        </select>
        <ActionBlink>
          <button type="submit" style={{ padding: "5px 10px" }} disabled={loading}>Add Attendance</button>
        </ActionBlink>
      </form>
      {attendance.length === 0 ? (
        <p>No attendance records found</p>
      ) : (
        <table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Employee</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Date</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map(att => (
              <tr key={att.attendanceId}>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{att.attendanceId}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{getEmployeeName(att.empId)}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{att.date}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{att.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AttendanceList;

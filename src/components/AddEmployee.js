import React, { useState, useEffect } from "react";
import { addEmployee, getDepartments, getRoles } from "../services/EmployeeService";
import ActionBlink from "./ActionBlink";


function AddEmployee() {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    contact: "",
    departmentId: "",
    roleId: ""
  });
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deptError, setDeptError] = useState(null);
  const [roleError, setRoleError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [deptRes, roleRes] = await Promise.allSettled([
        getDepartments(),
        getRoles()
      ]);

      if (deptRes.status === 'fulfilled') {
        setDepartments(deptRes.value.data || []);
      } else {
        console.error("Error loading departments:", deptRes.reason);
setDeptError("Unable to load departments. Please check backend connection.");
      }

      if (roleRes.status === 'fulfilled') {
        setRoles(roleRes.value.data || []);
      } else {
        console.error("Error loading roles:", roleRes.reason);
setRoleError("Unable to load roles. Please check backend connection.");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.dob || !formData.contact || !formData.departmentId || !formData.roleId) {
      alert("Please fill in all fields");
      return;
    }
    try {
      await addEmployee(formData);
      alert("Employee Added Successfully");
      setFormData({
        name: "",
        dob: "",
        contact: "",
        departmentId: "",
        roleId: ""
      });
    } catch (err) {
      console.error("Error adding employee:", err);
      alert("Error adding employee. Please try again.");
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center", maxWidth: "600px", margin: "auto" }}>
        <h2>Add Employee</h2>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Add Employee</h2>
      {error && (
        <div style={{ color: "red", textAlign: "center", marginBottom: "20px" }}>
          {error}
          <button 
            onClick={loadData} 
            style={{ padding: "5px 10px", cursor: "pointer", marginLeft: "10px" }}
          >
            Retry
          </button>
        </div>
      )}
      <button onClick={loadData} style={{ padding: "5px 10px", marginBottom: "20px", cursor: "pointer" }}>
        Refresh Data
      </button>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dob"
          placeholder="Date of Birth"
          value={formData.dob}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={formData.contact}
          onChange={handleChange}
          required
        />
        <select name="departmentId" value={formData.departmentId} onChange={handleChange} required>
          <option value="">Select Department</option>
          {departments.map(dept => (
            <option key={dept.departmentId} value={dept.departmentId}>{dept.departmentName}</option>
          ))}
        </select>
        {departments.length === 0 && !deptError && (
          <p style={{ color: 'red' }}>No departments available. <a href="/departments" style={{ color: 'blue' }}>Add Departments</a></p>
        )}
        {deptError && (
<p style={{ color: 'red' }}>Unable to load departments. <a href="/departments" style={{ color: 'blue' }}>Manage Departments</a></p>
        )}
        <select name="roleId" value={formData.roleId} onChange={handleChange} required>
          <option value="">Select Role</option>
          {roles.map(role => (
            <option key={role.roleId} value={role.roleId}>{role.roleName}</option>
          ))}
        </select>
        {roles.length === 0 && !roleError && (
          <p style={{ color: 'red' }}>No roles available. <a href="/roles" style={{ color: 'blue' }}>Add Roles</a></p>
        )}
        {roleError && (
<p style={{ color: 'red' }}>Unable to load roles. <a href="/roles" style={{ color: 'blue' }}>Manage Roles</a></p>
        )}
        <ActionBlink>
          <button type="submit" style={{ padding: "10px", backgroundColor: "#4CAF50", color: "white", border: "none", cursor: "pointer" }}>Add Employee</button>
        </ActionBlink>
      </form>
    </div>
  );
}

export default AddEmployee;


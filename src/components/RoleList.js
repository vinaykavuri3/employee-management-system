import React, { useEffect, useState } from "react";
import { getRoles, addRole } from "../services/EmployeeService";
import ActionBlink from "./ActionBlink";


function RoleList() {
  const [roles, setRoles] = useState([]);
  const [newRole, setNewRole] = useState({ roleName: "", salary: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getRoles();
      setRoles(res.data || []);
    } catch (err) {
      console.error("Error loading roles:", err);
setError("Unable to fetch roles data. Please check backend connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newRole.roleName.trim()) {
      alert("Please enter a role name");
      return;
    }
    if (!newRole.salary || parseFloat(newRole.salary) <= 0) {
      alert("Please enter a valid salary");
      return;
    }
    try {
      await addRole({ roleName: newRole.roleName.trim(), salary: parseFloat(newRole.salary) });
      alert("Role added successfully");
      setNewRole({ roleName: "", salary: "" });
      await loadRoles();
    } catch (err) {
      console.error("Error adding role:", err);
      alert("Error adding role. Please try again.");
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Roles</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Roles</h2>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={loadRoles} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Roles</h2>
      <button onClick={loadRoles} style={{ padding: "5px 10px", marginBottom: "20px", cursor: "pointer" }}>
        Refresh
      </button>
      <form onSubmit={handleAdd} style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Role Name"
          value={newRole.roleName}
          onChange={(e) => setNewRole({ ...newRole, roleName: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Salary"
          value={newRole.salary}
          onChange={(e) => setNewRole({ ...newRole, salary: e.target.value })}
          required
        />
        <ActionBlink>
          <button type="submit" style={{ padding: "5px 10px" }}>Add Role</button>
        </ActionBlink>
      </form>
      {roles.length === 0 ? (
        <p>No roles found</p>
      ) : (
        <table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Role Name</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Salary</th>
            </tr>
          </thead>
          <tbody>
            {roles.map(role => (
              <tr key={role.roleId}>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{role.roleId}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{role.roleName}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{role.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RoleList;


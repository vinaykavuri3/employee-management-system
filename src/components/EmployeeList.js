import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee, updateEmployee, getDepartments, getRoles } from "../services/EmployeeService";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    dob: "",
    contact: "",
    departmentId: "",
    roleId: ""
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [employeesRes, departmentsRes, rolesRes] = await Promise.allSettled([
        getEmployees(),
        getDepartments(),
        getRoles()
      ]);

      if (employeesRes.status === 'fulfilled') {
        const list = employeesRes.value.data || [];
        setEmployees(list.map(normalizeEmployeeForUI));
      } else {
        console.error("Error loading employees:", employeesRes.reason);
        setError("Unable to fetch employees data. Please check backend connection and retry.");
      }

      if (departmentsRes.status === 'fulfilled') {
        setDepartments(departmentsRes.value.data || []);
      } else {
        console.error("Error loading departments:", departmentsRes.reason);
      }

      if (rolesRes.status === 'fulfilled') {
        setRoles(rolesRes.value.data || []);
      } else {
        console.error("Error loading roles:", rolesRes.reason);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await deleteEmployee(id);
      alert("Employee deleted successfully");
      await loadData();
    } catch (err) {
      console.error("Error deleting employee:", err);
      alert("Error deleting employee. Please try again.");
    }
  };

  const normalizeEmployeeId = (emp) => {
    if (!emp) return null;
    // Backend might return `id` instead of `empId`
    return emp.empId ?? emp.id ?? null;
  };

  const normalizeEmployeeForUI = (emp) => {
    if (!emp) return emp;
    const empId = normalizeEmployeeId(emp);
    return {
      ...emp,
      empId
    };
  };

  const handleEdit = (emp) => {
    const normalized = normalizeEmployeeForUI(emp);
    setEditingEmployee(normalized.empId);
    setEditForm({
      name: normalized.name || "",
      dob: normalized.dob || "",
      contact: normalized.contact || "",
      departmentId: normalized.departmentId || "",
      roleId: normalized.roleId || ""
    });
  };

  const handleSave = async () => {
    if (!editForm.name.trim() || !editForm.dob || !editForm.contact || !editForm.departmentId || !editForm.roleId) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await updateEmployee(editingEmployee, editForm);
      alert("Employee updated successfully");
      setEditingEmployee(null);
      await loadData();
    } catch (err) {
      console.error("Error updating employee:", err);
      alert("Error updating employee. Please try again.");
    }
  };

  const handleCancel = () => {
    setEditingEmployee(null);
  };

  const getDepartmentName = (id) => {
    if (!id) return "Not Available";
    const dept = departments.find(d => d && d.departmentId === id);
    return dept ? dept.departmentName : `Department ${id} (Not Available)`;
  };

  const getRoleName = (id) => {
    if (!id) return "Not Available";
    const role = roles.find(r => r && r.roleId === id);
    return role ? role.roleName : `Role ${id} (Not Available)`;
  };


  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Employee List</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Employee List</h2>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={loadData} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee List</h2>
      <h3>Total: {employees.length}</h3>

      {employees.length === 0 ? (
        <p>No employees found</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid #ddd', minWidth: '800px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>DOB</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>Contact</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>Department</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>Role</th>
                <th style={{ padding: '8px', border: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => {
                const empId = emp?.empId ?? emp?.id;
                if (!empId) return null;
                return (
                  <tr key={empId}>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>{emp.empId}</td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                      {editingEmployee === emp.empId ? (
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          style={{ width: '100%' }}
                        />
                      ) : (
                        emp.name || "N/A"
                      )}
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                      {editingEmployee === emp.empId ? (
                        <input
                          type="date"
                          value={editForm.dob}
                          onChange={(e) => setEditForm({ ...editForm, dob: e.target.value })}
                          style={{ width: '100%' }}
                        />
                      ) : (
                        emp.dob || "N/A"
                      )}
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                      {editingEmployee === emp.empId ? (
                        <input
                          type="text"
                          value={editForm.contact}
                          onChange={(e) => setEditForm({ ...editForm, contact: e.target.value })}
                          style={{ width: '100%' }}
                        />
                      ) : (
                        emp.contact || "N/A"
                      )}
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                      {editingEmployee === emp.empId ? (
                        <select
                          value={editForm.departmentId}
                          onChange={(e) => setEditForm({ ...editForm, departmentId: e.target.value })}
                          style={{ width: '100%' }}
                        >
                          <option value="">Select Department</option>
                          {departments.map(dept => (
                            <option key={dept.departmentId} value={dept.departmentId}>{dept.departmentName}</option>
                          ))}
                        </select>
                      ) : (
                        getDepartmentName(emp.departmentId)
                      )}
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                      {editingEmployee === emp.empId ? (
                        <select
                          value={editForm.roleId}
                          onChange={(e) => setEditForm({ ...editForm, roleId: e.target.value })}
                          style={{ width: '100%' }}
                        >
                          <option value="">Select Role</option>
                          {roles.map(role => (
                            <option key={role.roleId} value={role.roleId}>{role.roleName}</option>
                          ))}
                        </select>
                      ) : (
                        getRoleName(emp.roleId)
                      )}
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                      {editingEmployee === emp.empId ? (
                        <>
                          <button 
                            onClick={handleSave} 
                            style={{ 
                              backgroundColor: '#4CAF50', 
                              color: 'white', 
                              border: 'none', 
                              padding: '5px 10px', 
                              cursor: 'pointer',
                              borderRadius: '3px',
                              marginRight: '5px'
                            }}
                          >
                            Save
                          </button>
                          <button 
                            onClick={handleCancel} 
                            style={{ 
                              backgroundColor: '#f44336', 
                              color: 'white', 
                              border: 'none', 
                              padding: '5px 10px', 
                              cursor: 'pointer',
                              borderRadius: '3px'
                            }}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => handleEdit(emp)} 
                            style={{ 
                              backgroundColor: '#2196F3', 
                              color: 'white', 
                              border: 'none', 
                              padding: '5px 10px', 
                              cursor: 'pointer',
                              borderRadius: '3px',
                              marginRight: '5px'
                            }}
                            disabled={loading}
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDelete(emp.empId)} 
                            style={{ 
                              backgroundColor: '#f44336', 
                              color: 'white', 
                              border: 'none', 
                              padding: '5px 10px', 
                              cursor: 'pointer',
                              borderRadius: '3px'
                            }}
                            disabled={loading}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default EmployeeList;
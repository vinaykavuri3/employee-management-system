import React, { useEffect, useState } from "react";
import { getPayroll, addPayroll, getEmployees } from "../services/EmployeeService";
import ActionBlink from "./ActionBlink";


function PayrollList() {
  const [payroll, setPayroll] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [newPay, setNewPay] = useState({ empId: "", month: "", salaryPaid: "", paymentDate: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [payrollRes, employeesRes] = await Promise.allSettled([
        getPayroll(),
        getEmployees()
      ]);

      if (payrollRes.status === 'fulfilled') {
        setPayroll(payrollRes.value.data || []);
      } else {
        console.error("Error loading payroll:", payrollRes.reason);
        setError("Unable to fetch payroll data. Please check backend connection and retry.");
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
    if (!newPay.empId || !newPay.month.trim() || !newPay.salaryPaid || !newPay.paymentDate) {
      alert("Please fill all fields correctly");
      return;
    }
    try {
      await addPayroll({
        empId: parseInt(newPay.empId),
        month: newPay.month.trim(),
        salaryPaid: parseFloat(newPay.salaryPaid),
        paymentDate: newPay.paymentDate
      });
      alert("Payroll added successfully");
      setNewPay({ empId: "", month: "", salaryPaid: "", paymentDate: "" });
      await loadData();
    } catch (err) {
      console.error("Error adding payroll:", err);
      alert("Error adding payroll. Please try again.");
    }
  };

  const getEmployeeName = (id) => {
    const emp = employees.find(e => e.empId === id);
    return emp ? emp.name : id;
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Payroll</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Payroll</h2>
        <p style={{ color: "red" }}>{error}</p>
        <button onClick={loadData} style={{ padding: "10px 20px", cursor: "pointer" }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payroll</h2>
      <button onClick={loadData} style={{ padding: "5px 10px", marginBottom: "20px", cursor: "pointer" }}>
        Refresh
      </button>
      <form onSubmit={handleAdd} style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select 
          value={newPay.empId} 
          onChange={(e) => setNewPay({ ...newPay, empId: e.target.value })} 
          required
          disabled={loading}
        >
          <option value="">Select Employee</option>
          {employees.map(emp => (
            <option key={emp.empId} value={emp.empId}>{emp.name}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Month (e.g., April 2025)"
          value={newPay.month}
          onChange={(e) => setNewPay({ ...newPay, month: e.target.value })}
          required
          disabled={loading}
        />
        <input
          type="number"
          placeholder="Salary Paid"
          value={newPay.salaryPaid}
          onChange={(e) => setNewPay({ ...newPay, salaryPaid: e.target.value })}
          required
          disabled={loading}
        />
        <input
          type="date"
          value={newPay.paymentDate}
          onChange={(e) => setNewPay({ ...newPay, paymentDate: e.target.value })}
          required
          disabled={loading}
        />
        <ActionBlink>
          <button type="submit" style={{ padding: "5px 10px" }} disabled={loading}>Add Payroll</button>
        </ActionBlink>
      </form>
      {payroll.length === 0 ? (
        <p>No payroll records found</p>
      ) : (
        <table style={{ borderCollapse: 'collapse', width: '100%', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Employee</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Month</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Salary Paid</th>
              <th style={{ padding: '8px', border: '1px solid #ddd' }}>Payment Date</th>
            </tr>
          </thead>
          <tbody>
            {payroll.map(pay => (
              <tr key={pay.payrollId}>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{pay.payrollId}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{getEmployeeName(pay.empId)}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{pay.month}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{pay.salaryPaid}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{pay.paymentDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PayrollList;

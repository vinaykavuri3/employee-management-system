import api from "./ApiService";
import * as mock from "./MockService";

// NOTE: Backend runs on API_BASE (http://localhost:8081)
// Endpoints implemented in Spring:
//  - /employees (GET, POST, PUT /{id}, DELETE /{id})
//  - /departments (GET, POST)
//  - /roles (GET, POST)
//  - /attendance (GET, POST)
//  - /payroll (GET, POST)

const withAttendanceFallback = async (fn) => {
  try {
    return await fn();
  } catch (err) {
    console.warn("Backend attendance unavailable; using MockService.", err);
    return mock.getAttendance();
  }
};

const withEmployeesFallback = async (fn) => {
  try {
    return await fn();
  } catch (err) {
    console.warn("Backend employees unavailable; using MockService.", err);
    return mock.getEmployees();
  }
};

// Employees
export const getEmployees = () => withEmployeesFallback(() => api.get("/employees"));

export const addEmployee = async (employee) => {
  try {
    return await api.post("/employees", employee);
  } catch (err) {
    console.warn("Backend addEmployee unavailable; using MockService.", err);
    return mock.addEmployee(employee);
  }
};

export const updateEmployee = async (id, employee) => {
  try {
    return await api.put(`/employees/${id}`, employee);
  } catch (err) {
    console.warn("Backend updateEmployee unavailable; using MockService.", err);
    return mock.updateEmployee(id, employee);
  }
};

export const deleteEmployee = async (id) => {
  try {
    return await api.delete(`/employees/${id}`);
  } catch (err) {
    console.warn("Backend deleteEmployee unavailable; using MockService.", err);
    return mock.deleteEmployee(id);
  }
};



// Departments
const withDepartmentsFallback = async (fn) => {
  try {
    return await fn();
  } catch (err) {
    console.warn("Backend departments unavailable; using MockService.", err);
    return mock.getDepartments();
  }
};

export const getDepartments = () => withDepartmentsFallback(() => api.get("/departments"));

export const addDepartment = async (department) => {
  try {
    return await api.post("/departments", department);
  } catch (err) {
    console.warn("Backend addDepartment unavailable; using MockService.", err);
    return mock.addDepartment(department);
  }
};

// Roles
const withRolesFallback = async (fn) => {
  try {
    return await fn();
  } catch (err) {
    console.warn("Backend roles unavailable; using MockService.", err);
    return mock.getRoles();
  }
};

export const getRoles = () => withRolesFallback(() => api.get("/roles"));

export const addRole = async (role) => {
  try {
    return await api.post("/roles", role);
  } catch (err) {
    console.warn("Backend addRole unavailable; using MockService.", err);
    return mock.addRole(role);
  }
};


// Attendance
export const getAttendance = () => withAttendanceFallback(() => api.get("/attendance"));

export const addAttendance = async (attendance) => {
  try {
    return await api.post("/attendance", attendance);
  } catch (err) {
    console.warn("Backend addAttendance unavailable; using MockService.", err);
    return mock.addAttendance(attendance);
  }
};

// Payroll
export const getPayroll = () => api.get("/payroll");

export const addPayroll = async (payroll) => {
  try {
    return await api.post("/payroll", payroll);
  } catch (err) {
    console.warn("Backend addPayroll unavailable; using MockService.", err);
    return mock.addPayroll(payroll);
  }
};




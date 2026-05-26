const STORAGE_KEYS = {
  employees: 'mock_employees',
  departments: 'mock_departments',
  roles: 'mock_roles',
  attendance: 'mock_attendance',
  payroll: 'mock_payroll'
};

const INITIAL_DATA = {
  employees: [
    { empId: 1, name: "John Doe", dob: "1990-01-01", contact: "1234567890", departmentId: 1, roleId: 1 },
    { empId: 2, name: "Jane Smith", dob: "1985-05-15", contact: "0987654321", departmentId: 2, roleId: 2 },
    { empId: 3, name: "Bob Johnson", dob: "1992-03-20", contact: "1122334455", departmentId: 1, roleId: 3 }
  ],
  departments: [
    { departmentId: 1, departmentName: "Engineering" },
    { departmentId: 2, departmentName: "HR" },
    { departmentId: 3, departmentName: "Finance" }
  ],
  roles: [
    { roleId: 1, roleName: "Developer", salary: 50000 },
    { roleId: 2, roleName: "Manager", salary: 70000 },
    { roleId: 3, roleName: "Tester", salary: 45000 }
  ],
  attendance: [
    { attendanceId: 1, empId: 1, date: "2024-10-01", status: "Present" },
    { attendanceId: 2, empId: 2, date: "2024-10-01", status: "Absent" },
    { attendanceId: 3, empId: 3, date: "2024-10-01", status: "Present" }
  ],
  payroll: [
    { payrollId: 1, empId: 1, month: "October 2024", salaryPaid: 50000, paymentDate: "2024-10-05" },
    { payrollId: 2, empId: 2, month: "October 2024", salaryPaid: 60000, paymentDate: "2024-10-06" },
    { payrollId: 3, empId: 3, month: "October 2024", salaryPaid: 55000, paymentDate: "2024-10-07" }
  ]
};

const getNextId = (dataType) => {
  const data = getData(dataType);
  return Math.max(...data.map(item => parseInt(item[`${dataType.replace(/s$/, 'Id')}`])), 0) + 1;
};

const getData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEYS[key]) || 'null');
    return data || INITIAL_DATA[key];
  } catch {
    return INITIAL_DATA[key];
  }
};

const saveData = (key, data) => {
  localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(data));
};

const dataOps = {
  async get(key) {
    return Promise.resolve({ data: getData(key) });
  },
  async add(key, item) {
    const data = [...getData(key)];
    item[`${key.replace(/s$/, 'Id')}`] = getNextId(key);
    data.push(item);
    saveData(key, data);
    return Promise.resolve({ data: item });
  },
  async update(key, id, item) {
    const data = getData(key);
    const index = data.findIndex(it => it[`${key.replace(/s$/, 'Id')}`] == id);
    if (index > -1) {
      data[index] = { ...data[index], ...item };
      saveData(key, data);
      return Promise.resolve({ data: data[index] });
    }
    throw new Error('Not found');
  },
  async delete(key, id) {
    const data = getData(key);
    const newData = data.filter(it => it[`${key.replace(/s$/, 'Id')}`] != id);
    saveData(key, newData);
    return Promise.resolve();
  }
};

export const getEmployees = () => dataOps.get('employees');
export const addEmployee = (employee) => dataOps.add('employees', employee);
export const updateEmployee = (id, employee) => dataOps.update('employees', id, employee);
export const deleteEmployee = (id) => dataOps.delete('employees', id);

export const getDepartments = () => dataOps.get('departments');
export const addDepartment = (department) => dataOps.add('departments', department);

export const getRoles = () => dataOps.get('roles');
export const addRole = (role) => dataOps.add('roles', role);

export const getAttendance = () => dataOps.get('attendance');
export const addAttendance = (attendance) => dataOps.add('attendance', attendance);

export const getPayroll = () => dataOps.get('payroll');
export const addPayroll = (payroll) => dataOps.add('payroll', payroll);


# Employee Management System

A comprehensive React frontend for managing employees, departments, roles, attendance, and payroll.

## Features

- **Employee Management**: Add, view, and delete employees with full profile details
- **Department Management**: Create and view departments
- **Role Management**: Define roles with salaries
- **Attendance Tracking**: Record daily attendance for employees
- **Payroll Management**: Manage salary payments and records

## Components

- `EmployeeList`: Displays all employees in a table with department and role names
- `AddEmployee`: Form to add new employees with all required fields
- `DepartmentList`: Manage departments
- `RoleList`: Manage roles and salaries
- `AttendanceList`: Track employee attendance
- `PayrollList`: Handle payroll records

## API Integration

The frontend connects to a backend API at `http://localhost:8080` with the following endpoints:

- `GET /employees` - Get all employees
- `POST /employees` - Add new employee
- `PUT /employees/:id` - Update employee
- `DELETE /employees/:id` - Delete employee
- `GET /departments` - Get all departments
- `POST /departments` - Add department
- `GET /roles` - Get all roles
- `POST /roles` - Add role
- `GET /attendance` - Get attendance records
- `POST /attendance` - Add attendance
- `GET /payroll` - Get payroll records
- `POST /payroll` - Add payroll

## Getting Started

1. Ensure the backend is running on port 8080
2. Install dependencies: `npm install`
3. Start the development server: `npm start`
4. Open [http://localhost:3001](http://localhost:3001) in your browser

## Navigation

Use the navigation bar to switch between different sections:
- Employees: View employee list
- Add Employee: Add new employees
- Departments: Manage departments
- Roles: Manage roles
- Attendance: Track attendance
- Payroll: Manage payroll

## Styling

The app uses inline styles and CSS classes for a clean, professional look with:
- Responsive tables
- Form styling
- Navigation header
- Hover effects on buttons

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

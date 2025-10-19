import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import EmployeeForm from "./component/EmployeeForm";
import EmployeeList from "./component/EmployeeList";
import EmployeeUpdate from "./component/EmployeeUpdate";
import EmployeeDetails from "./component/EmployeeDetails"; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/employee-form" replace />} />

        <Route path="/employee-form" element={<EmployeeForm />} />

        <Route path="/employee-list" element={<EmployeeList />} />

        <Route path="/emp-update/:id" element={<EmployeeUpdate />} />

        <Route path="/emp-list/:id" element={<EmployeeDetails />} />

        <Route path="*" element={<h1 className="text-center mt-5">Page Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;

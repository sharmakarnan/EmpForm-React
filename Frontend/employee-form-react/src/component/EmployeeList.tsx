import React,{ useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
  joiningDate: string;
  gender: string;
  maritalStatus: string;
  address: string;
  countryName: string;
  statename: string;
  cityname: string;
}

export default function EmployeeList() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:8083/api/getAllEmployee"); 
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  const goBack = () => {
    navigate("/");
  };

  const viewDetails = (id: number) => {
     navigate(`/emp-list/${id}`);
};


  const updateEmp = (id: number) => {
    navigate(`/emp-update/${id}`);
  };

  const deleteEmp = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this employee : " + id)) {
      try {
        const res = await fetch(`http://localhost:8083/api/deleteEmployeeById/${id}`, {
          method: "DELETE",
        });
        const result = await res.json();
        alert(result.message);
        setEmployees(employees.filter((emp) => emp.id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete employee");
      }
    }
  };

  const getAge = (dob: string) => {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;
    return age;
  };

  return (
    <div className="container mt-5 mb-5">
      <h3 className="text-center mb-4">Employee List Details</h3>

      <div className="text-start mb-3">
        <button className="btn btn-secondary" onClick={goBack}>
          Home
        </button>
      </div>

      {employees.length > 0 ? (
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Sl No</th>
                <th>FirstName</th>
                <th>LastName</th>
                <th>Email</th>
                <th>Phone</th>
                <th>DOB</th>
                <th>Age</th>
                <th>Joining Date</th>
                <th>Gender</th>
                <th>Marital Status</th>
                <th>Address</th>
                <th>Country</th>
                <th>State</th>
                <th>City</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, i) => (
                <tr key={emp.id}>
                  <td>{i + 1}</td>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phoneNumber}</td>
                  <td>{new Date(emp.dob).toLocaleDateString()}</td>
                  <td>{getAge(emp.dob)}</td>
                  <td>{new Date(emp.joiningDate).toLocaleDateString()}</td>
                  <td>{emp.gender}</td>
                  <td>{emp.maritalStatus}</td>
                  <td>{emp.address}</td>
                  <td>{emp.countryName}</td>
                  <td>{emp.statename}</td>
                  <td>{emp.cityname}</td>
                  <td>
                    <button
                      className="btn btn-info btn-sm me-1"
                      onClick={() => viewDetails(emp.id)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-danger btn-sm me-1"
                      onClick={() => deleteEmp(emp.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="btn btn-success btn-sm me-1"
                      onClick={() => updateEmp(emp.id)}
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center text-muted mt-3">No employee records available.</div>
      )}
    </div>
  );
}

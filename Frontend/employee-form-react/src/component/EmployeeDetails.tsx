
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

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

const EmployeeDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:8083/api/getEmployeeById/${id}`)
        .then((res) => res.json())
        .then((data) => setEmployee(data))
        .catch(() => setEmployee(null));
    }
  }, [id]);

  const getAge = (dob: string) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;
    return age;
  };

  if (!employee) return <p className="text-center mt-4">Employee not found.</p>;

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4">Employee Details</h3>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow rounded">
            <div className="card-header bg-light fw-bold">Personal Information</div>
            <div className="card-body">
              <p><strong>First Name:</strong> {employee.firstName}</p>
              <p><strong>Last Name:</strong> {employee.lastName}</p>
              <p><strong>Gender:</strong> {employee.gender}</p>
              <p><strong>DOB:</strong> {new Date(employee.dob).toLocaleDateString()}</p>
              <p><strong>Age:</strong> {getAge(employee.dob)}</p>
              <p><strong>Marital Status:</strong> {employee.maritalStatus}</p>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow rounded">
            <div className="card-header bg-light fw-bold">Contact Information</div>
            <div className="card-body">
              <p><strong>Email:</strong> {employee.email}</p>
              <p><strong>Phone:</strong> {employee.phoneNumber}</p>
              <p><strong>Address:</strong> {employee.address}</p>
              <p><strong>Country:</strong> {employee.countryName}</p>
              <p><strong>State:</strong> {employee.statename}</p>
              <p><strong>City:</strong> {employee.cityname}</p>
            </div>
          </div>
        </div>

        <div className="col-md-12 mb-4">
          <div className="card shadow rounded">
            <div className="card-header bg-light fw-bold">Job Information</div>
            <div className="card-body">
              <p><strong>Joining Date:</strong> {new Date(employee.joiningDate).toLocaleDateString()}</p>
              <p><strong>Staff ID:</strong> {employee.id}</p>
            </div>
          </div>
        </div>

        <div className="col-12 text-end">
          <button className="btn btn-secondary me-2" onClick={() => navigate(-1)}>Back</button>
          <button className="btn btn-secondary" onClick={() => navigate("/")}>Home</button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;

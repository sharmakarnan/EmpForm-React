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
  age: number;
  address: string;
  countryName: string;
  statename: string;
  cityname: string;
}

interface Country { countryName: string; countryCode: string }
interface State { statename: string; statecode: string }
interface City { cityname: string }

export default function EmployeeUpdate() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [data, setData] = useState<Employee>({
    id: 0, firstName: "", lastName: "", email: "", phoneNumber: "",
    dob: "", joiningDate: "", gender: "", maritalStatus: "", age: 0,
    address: "", countryName: "", statename: "", cityname: ""
  });

  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [dobError, setDobError] = useState<string | null>(null);
  const [joiningDateError, setJoiningDateError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://localhost:8083/api/getEmployeeById/${id}`)
      .then(res => res.json())
      .then(emp => setData(emp))
      .catch(err => console.error(err));

    fetchCountries();
  }, [id]);

  const fetchCountries = async () => {
    try {
      const res = await fetch(`http://localhost:8083/api/getCountryList`);
      const list = await res.json();
      setCountries(list);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStates = async (countryCode: string) => {
    try {
      const res = await fetch(`http://localhost:8083/api/getState/${countryCode}`);
      const list = await res.json();
      setStates(list);
      setCities([]);
      setData(prev => ({ ...prev, statename: "", cityname: "" }));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCities = async (stateCode: string) => {
    try {
      const res = await fetch(`http://localhost:8083/api/getCity/${stateCode}`);
      const list = await res.json();
      setCities(list);
      setData(prev => ({ ...prev, cityname: "" }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dob = new Date(e.target.value);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    const dayDiff = today.getDate() - dob.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;

    setData(prev => ({ ...prev, dob: e.target.value, age }));

    if (dob > today) setDobError("Date of Birth cannot be in the future");
    else if (age < 20) setDobError("You must be at least 20 years old");
    else setDobError(null);
  };

  const handleJoiningDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const joiningDate = new Date(e.target.value);
    const today = new Date();
    setData(prev => ({ ...prev, joiningDate: e.target.value }));
    if (joiningDate > today) setJoiningDateError("Joining Date cannot be in the future");
    else setJoiningDateError(null);
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.selectedOptions[0];
    const countryName = selected.value;
    const countryCode = selected.getAttribute("data-code") || "";
    setData(prev => ({ ...prev, countryName }));
    if (countryCode) fetchStates(countryCode);
  };

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.selectedOptions[0];
    const statename = selected.value;
    const statecode = selected.getAttribute("data-code") || "";
    setData(prev => ({ ...prev, statename }));
    if (statecode) fetchCities(statecode);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (dobError || joiningDateError) return alert("Please fix errors before submitting");

    try {
      const res = await fetch(`http://localhost:8083/api/updateEmployeeById/${data.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      alert("Employee updated successfully!");
      navigate("/employee-list");
    } catch (err) {
      console.error(err);
      alert("Failed to update employee");
    }
  };

  return (
    <div className="container d-flex justify-content-center mt-4">
      <div className="col-md-6">
        <h2 className="text-center mb-4">Update Employee</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>First Name</label>
            <input type="text" className="form-control" name="firstName" value={data.firstName} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Last Name</label>
            <input type="text" className="form-control" name="lastName" value={data.lastName} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input type="email" className="form-control" name="email" value={data.email} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Phone Number</label>
            <input type="text" className="form-control" name="phoneNumber" value={data.phoneNumber} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>DOB</label>
            <input type="date" className="form-control" name="dob" value={data.dob} onChange={handleDobChange} required />
            {dobError && <small className="text-danger">{dobError}</small>}
          </div>

          <div className="mb-3">
            <label>Joining Date</label>
            <input type="date" className="form-control" name="joiningDate" value={data.joiningDate} onChange={handleJoiningDateChange} required />
            {joiningDateError && <small className="text-danger">{joiningDateError}</small>}
          </div>

          <div className="mb-3">
            <label>Gender</label><br />
            <input type="radio" name="gender" value="Male" checked={data.gender === "Male"} onChange={handleChange} /> Male{" "}
            <input type="radio" name="gender" value="Female" checked={data.gender === "Female"} onChange={handleChange} /> Female
          </div>

          <div className="mb-3">
            <label>Marital Status</label>
            <select name="maritalStatus" className="form-control" value={data.maritalStatus} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Age</label>
            <input type="number" className="form-control" value={data.age} readOnly />
          </div>

          <div className="mb-3">
            <label>Address</label>
            <textarea className="form-control" name="address" value={data.address} onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Country</label>
            <select className="form-control" value={data.countryName} onChange={handleCountryChange} required>
              <option value="">-- Select Country --</option>
              {countries.map(c => <option key={c.countryCode} data-code={c.countryCode} value={c.countryName}>{c.countryName}</option>)}
            </select>
          </div>

          <div className="mb-3">
            <label>State</label>
            <select className="form-control" value={data.statename} onChange={handleStateChange} required>
              <option value="">-- Select State --</option>
              {states.map(s => <option key={s.statecode} data-code={s.statecode} value={s.statename}>{s.statename}</option>)}
            </select>
          </div>

          <div className="mb-3">
            <label>City</label>
            <select className="form-control" value={data.cityname} onChange={handleChange} name="cityname" required>
              <option value="">-- Select City --</option>
              {cities.map(c => <option key={c.cityname} value={c.cityname}>{c.cityname}</option>)}
            </select>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary" disabled={!!dobError || !!joiningDateError}>Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}

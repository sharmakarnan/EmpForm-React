import React, { useEffect, useState, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

interface Country {
  countryName: string;
  countryCode: string;
}

interface State {
  statename: string;
  statecode: string;
}

interface City {
  cityname: string;
}

export default function EmployeeForm() {
  const [data, setData] = useState<any>({});
  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [dobError, setDobError] = useState<string | null>(null);
  const [joiningDateError, setJoiningDateError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    try {
      const res = await fetch("http://localhost:8083/api/getCountryList");
      const json = await res.json();
      setCountries(json);
    } catch (err) {
      console.error("Error fetching countries:", err);
    }
  };

  const onCountryChange = async (event: ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = event.target.selectedOptions[0];
    const countryName = selectedOption.value;
    const countryCode = selectedOption.getAttribute("data-code") || "";

    setData({ ...data, countryName });

    if (!countryCode) {
      setStates([]);
      setCities([]);
      setData((prev: any) => ({ ...prev, statename: "", cityname: "" }));
      return;
    }

    try {
      const res = await fetch(`http://localhost:8083/api/getState/${countryCode}`);
      const json = await res.json();
      setStates(json);
      setCities([]);
      setData((prev: any) => ({ ...prev, statename: "", cityname: "" }));
    } catch (err) {
      console.error("Error fetching states:", err);
    }
  };

  const onStateChange = async (event: ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = event.target.selectedOptions[0];
    const statename = selectedOption.value;
    const statecode = selectedOption.getAttribute("data-code") || "";

    setData({ ...data, statename });

    if (!statecode) {
      setCities([]);
      setData((prev: any) => ({ ...prev, cityname: "" }));
      return;
    }

    try {
      const res = await fetch(`http://localhost:8083/api/getCity/${statecode}`);
      const json = await res.json();
      setCities(json);
      setData((prev: any) => ({ ...prev, cityname: "" }));
    } catch (err) {
      console.error("Error fetching cities:", err);
    }
  };

  const onDobChange = (event: ChangeEvent<HTMLInputElement>) => {
  const dobValue = event.target.value; 
  const dob = new Date(dobValue);
  const today = new Date();

  if (dob > today) {
    setDobError("Date of Birth cannot be in the future");
    setData({ ...data, dob: dobValue, age: null });
    return;
  }

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  const dayDiff = today.getDate() - dob.getDate();
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;

  setData({ ...data, dob: dobValue, age }); 

  if (age < 20) setDobError("You must be at least 20 years old");
  else setDobError(null);
};

  const validateJoiningDate = (event: ChangeEvent<HTMLInputElement>) => {
  const joiningValue = event.target.value;
  const selectedDate = new Date(joiningValue);
  const today = new Date();

  setData({ ...data, joiningDate: joiningValue }); 

  if (selectedDate > today) {
    setJoiningDateError("Joining Date cannot be in the future");
  } else {
    setJoiningDateError(null);
  }
};


 const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:8083/api/saveEmployee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }

    const result = await res.json();
    console.log("Employee saved:", result);
    alert("Employee saved successfully!");

    navigate("/emp-list/:id");
  } catch (err) {
    console.error("Failed to save employee:", err);
    alert("Failed to save employee. Check console for details.");
  }
};


 

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-md-12">
          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-success text-white text-center rounded-top-4">
              <h3 className="mb-0">Employee Form</h3>
            </div>
            <div className="card-body p-5">
              <form onSubmit={onSubmit}>
                <h5 className="mb-4 text-secondary border-bottom pb-2">Personal Information</h5>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">First Name</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter First Name"
                      required
                      value={data.firstName || ""}
                      onChange={(e) => setData({ ...data, firstName: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Last Name</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="Enter Last Name"
                      required
                      value={data.lastName || ""}
                      onChange={(e) => setData({ ...data, lastName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Date of Birth</label>
                    <input
                      type="date"
                      className="form-control form-control-lg"
                      required
                      value={data.dob || ""}
                      onChange={onDobChange}
                    />
                    {dobError && <div className="text-danger small">{dobError}</div>}
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Joining Date</label>
                    <input
                      type="date"
                      className="form-control form-control-lg"
                      required
                      value={data.joiningDate || ""}
                      onChange={validateJoiningDate}
                    />
                    {joiningDateError && (
                      <div className="text-danger small">{joiningDateError}</div>
                    )}
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">Gender</label>
                    <div className="form-check form-check-inline ms-1">
                      <input
                        type="radio"
                        className="form-check-input"
                        name="gender"
                        value="Male"
                        checked={data.gender === "Male"}
                        onChange={(e) => setData({ ...data, gender: e.target.value })}
                      />
                      <label className="form-check-label">Male</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        type="radio"
                        className="form-check-input"
                        name="gender"
                        value="Female"
                        checked={data.gender === "Female"}
                        onChange={(e) => setData({ ...data, gender: e.target.value })}
                      />
                      <label className="form-check-label">Female</label>
                    </div>
                  </div>

                  <div className="col-md-2 mb-3">
                    <label className="form-label fw-semibold">Marital Status</label>
                    <select
                      className="form-select form-select-lg"
                      value={data.maritalStatus || ""}
                      onChange={(e) => setData({ ...data, maritalStatus: e.target.value })}
                      required
                    >
                      <option value="">Select</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                    </select>
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">Age</label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      readOnly
                      value={data.age || ""}
                    />
                  </div>
                </div>

                <h5 className="mb-4 text-secondary border-bottom pb-2">Contact Information</h5>
               <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                    placeholder="Enter Email"
                  required
                  value={data.email || ""}
                   pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                   onChange={(e) => setData({ ...data, email: e.target.value })}
                      />
                  {!data.email?.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/) && data.email && (
                    <div className="text-danger small">Invalid email format</div>
                     )}
                      </div>

                <div className="mb-3">
                   <label className="form-label fw-semibold">Phone Number</label>
                  <input
                  type="text"
                   className="form-control form-control-lg"
                    placeholder="Enter Phone Number"
                    required
                    value={data.phoneNumber || ""}
                     pattern="^\d{10}$"
                      onChange={(e) => setData({ ...data, phoneNumber: e.target.value })}
                         />
                   {!data.phoneNumber?.match(/^\d{10}$/) && data.phoneNumber && (
                       <div className="text-danger small">Phone number must be 10 digits</div>
                   )}
                 </div>


                <h5 className="mb-4 text-secondary border-bottom pb-2">Address Details</h5>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Address</label>
                  <textarea
                    className="form-control form-control-lg"
                    placeholder="Enter Address"
                    required
                    value={data.address || ""}
                    onChange={(e) => setData({ ...data, address: e.target.value })}
                  ></textarea>
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">Country</label>
                    <select
                      className="form-select form-select-lg"
                      value={data.countryName || ""}
                      onChange={onCountryChange}
                    >
                      <option value="">-- Select Country --</option>
                      {countries.map((c) => (
                        <option key={c.countryCode} value={c.countryName} data-code={c.countryCode}>
                          {c.countryName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">State</label>
                    <select
                      className="form-select form-select-lg"
                      value={data.statename || ""}
                      onChange={onStateChange}
                    >
                      <option value="">-- Select State --</option>
                      {states.map((s) => (
                        <option key={s.statecode} value={s.statename} data-code={s.statecode}>
                          {s.statename}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">City</label>
                    <select
                      className="form-select form-select-lg"
                      value={data.cityname || ""}
                      onChange={(e) => setData({ ...data, cityname: e.target.value })}
                    >
                      <option value="">-- Select City --</option>
                      {cities.map((c, i) => (
                        <option key={i} value={c.cityname}>
                          {c.cityname}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="d-flex justify-content-between mt-4">
                 <Link to="/employee-list" className="btn btn-secondary">
                  Emp List
                  </Link>
                  <button type="submit" className="btn btn-success btn-lg" disabled={dobError !== null}>
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

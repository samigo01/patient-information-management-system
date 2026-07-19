import { useState, useEffect } from 'react';
import './App.css';
import axios from "axios";

function App() {

  const API_URL = "http://localhost:3000/api/patients";

    const initialPatient = {
    name: "",
    sex: "",
    dob: "",
    address: "",
    city: "", 
    country: "",
    mobile_number: ""
  };

  const [patient, setPatient] = useState(initialPatient);

  const [patients, setPatients] = useState([]);

  //Initialize and checking edit function
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  //Form validation Check
  const [errors, setErrors] = useState({});

  //Initialize search function
  const [searchTerm, setSearchTerm] = useState("");

  //Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 5;

  
  const fetchPatients = async() => {
    try {
      const response = await axios.get(API_URL);

    setPatients(response.data);
  } catch(error) {
    console.error(error);
  };
  }

   useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter((patient) => 
        patient.patient_id
                .toString()
                .includes(searchTerm)      
  )

  //Calculate Pagination
  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;

  //Patients for Current Page
  const currentPatients = filteredPatients.slice(
    indexOfFirstPatient,
    indexOfLastPatient
  );

  //Total Number of Pages
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

  //Create page number array
  const pageNumbers = [];

  for(let i=1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  useEffect(() => {
    const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

    if(currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [filteredPatients, currentPage, patientsPerPage]);

  
  const handleChange = (event) => {
    const {name, value} = event.target;

    setPatient({
      ...patient, [name]: value
    });

    setErrors({...errors, [name]: ""})

  };

  //Validating Form
  const validateForm = () => {
    let newErrors = {};

    if(!patient.name.trim()) {
      newErrors.name = "Patient Name is Required";
    }

    if(!patient.sex) {
      newErrors.sex = "Select Any one Sex Type";
    }

    if(!patient.dob) {
      newErrors.dob = "Date of Birth is Required";
    }

    if(!patient.address.trim()) {
      newErrors.address = "Address is Required";
    }

    if(!patient.city.trim()) {
      newErrors.city = "City is Required";
    }

    if(!patient.country.trim()) {
      newErrors.country = "Country is Required";
    }

    if(!patient.mobile_number.trim()) {
      newErrors.mobile_number = "Mobile Number is Required";
    }else if(!/^\d{10}$/.test(patient.mobile_number)) {
      newErrors.mobile_number = "Mobile Number Must be 10 Digits";
    }  
    
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async(event) => {
    event.preventDefault();

    if(!validateForm()) {
      return;
    }

    try {
    if(isEditing) {

      await axios.put(`${API_URL}/${editId}`, patient);

      alert("Patient Information Updated Successfully");

    } else {

      await axios.post(API_URL, patient);

      alert("Patient Created Successfully!");
    };
    
    await fetchPatients();

    setPatient(initialPatient);

    setIsEditing(false);
    setEditId(null);

  } catch(error) {
    console.error("Error Saving Patient: ",error);
    alert("Something Went Wrong");
  }
};

  const handleReset = () => {

    //clears all the input field
    setPatient(initialPatient);

    //Remove all error warnings
    setErrors({});

    //exit update patient form
    setIsEditing(false);

    setEditId(null);
  }

  const handleEdit = (patient) => {
    setPatient({...patient, dob: patient.dob.split("T")[0]});
    setEditId(patient.patient_id);
    setIsEditing(true);
  }


  const handleDelete = async(id) => {

    if(!window.confirm("Are you sure you want to delete this patient ?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Patient Information Deleted Successfully");

      await fetchPatients();

      //Calculate the total pages after deletion
      const newTotalPages = Math.ceil((filteredPatients.length -1) / patientsPerPage);

      // If the current page is greater than the new total pages,
      // move to the last available page
      if(currentPage > newTotalPages && currentPage > 1) {
        setCurrentPage(newTotalPages);
      }

    } catch(error) {
      console.error("Error Deleting Patient: ",error);
    }
  }

  return (
    <div className='app'>
      <h1 className='app-title'>
      <i className='bi bi-heart-pulse-fill'></i>
          Patient Information Management System
      </h1>

        <div className='main-container'>

          <div className='form-container'>

            <i className='bi bi-person-plus-fill'></i>
            <h2>{isEditing ? 'Edit Patient' : 'Add Patient'}</h2>
            <form onSubmit={handleSubmit}>

            <div className='form-group'>
            <label>Patient Name</label>

            <input placeholder='Enter Patient Name'
                type="text" 
                name="name" 
                value={patient.name} 
                onChange={handleChange}/>

                {errors.name && (<p className='error'>{errors.name}</p>)}
            </div>

            <div className='form-group'>
            <label>Sex</label>

            <select 
                name="sex"  
                value={patient.sex} 
                onChange={handleChange}>
                
                <option value="">-Select-</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            {errors.sex && (<p className='error'>{errors.sex}</p>)}

            </div>

            <div className='form-group'>
            <label>Date of Birth</label>

            <input
                  type="date" 
                  name="dob" 
                  value={patient.dob} 
                  onChange={handleChange}/>

                  {errors.dob && (<p className='error'>{errors.dob}</p>)}

            </div>

            <div className='form-group'>
            <label>Address</label>

            <textarea placeholder='Enter Address'
                  name="address" 
                  value={patient.address} 
                  onChange={handleChange}></textarea>

                  {errors.address && (<p className='error'>{errors.address}</p>)}

            </div>
  
            <div className='form-group'>
            <label>City</label>

            <input placeholder='Enter City'
                  type="text" 
                  name="city" 
                  value={patient.city} 
                  onChange={handleChange}/>

                  {errors.city && (<p className='error'>{errors.city}</p>)}

            </div>

            <div className='form-group'>
            <label>Country</label>

            <input placeholder='Enter Country'
                  type="text" 
                  name="country" 
                  value={patient.country} 
                  onChange={handleChange}/>

                  {errors.country && (<p className='error'>{errors.country}</p>)}

            </div>

            <div className='form-group'>
            <label>Mobile Number</label>

            <input placeholder='Enter Mobile Number'
                  type="text" 
                  name="mobile_number" 
                  maxLength="10"
                  value={patient.mobile_number} 
                  onChange={handleChange}/>

                  {errors.mobile_number && (<p className='error'>{errors.mobile_number}</p>)}

            </div>

            <div className='button-container'>
            <button type="submit">
              {isEditing ? "Update Patient" : "Add Patient"}
            </button>

            <button type="button" onClick={handleReset}>
                Reset
            </button>
            </div>

            </form>
          </div>
        
        <div className='table-container'>
          <i className='bi bi-card-list'></i>
            <h2>Patient List</h2>

            <div className='search-container'>
              <input 
              type ="text"
              placeholder='Search by Patient ID'
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
              className='search-input' />

            </div>
            <table className='patient-table'>
              <thead>
                  <tr>
                      <th>Patient ID</th>
                      <th>Name</th>
                      <th>Sex</th>
                      <th>Date Of Birth</th>
                      <th>Address</th>
                      <th>City</th>
                      <th>Country</th>
                      <th>Mobile</th>
                      <th>Actions</th>
                  </tr>
              </thead>

              <tbody>
                  {currentPatients.length > 0 ? (
                    currentPatients.map((patient) => (
                    <tr key={patient.patient_id}>
                      <td>{patient.patient_id}</td>
                      <td>{patient.name}</td>
                      <td>{patient.sex}</td>
                      <td>{patient.dob.split("T")[0]}</td>
                      <td>{patient.address}</td>
                      <td>{patient.city}</td>
                      <td>{patient.country}</td>
                      <td>{patient.mobile_number}</td>

                      <td>
                        <button className='action-btn edit-btn' onClick={() => handleEdit(patient)}>
                          <i className='bi bi-pencil-square'></i>
                          Edit
                          </button>

                        <button className='action-btn delete-btn' onClick={() => handleDelete(patient.patient_id)}>
                          <i className='bi bi-trash'></i>
                           Delete
                        </button>
                      </td>
                    </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className='no-data'>
                          No Patient Found.
                      </td>
                    </tr>
                  )
                }
              </tbody>
            </table>

          {totalPages > 1 && (
            <div className='pagination'>
              <button onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage == 1}>
                  Previous
                </button>

              {pageNumbers.map((number) => (
                <button
                  key={number}
                  onClick={() => setCurrentPage(number)}
                  className={currentPage === number ? "active-page" : ""}>
                    {number}
                  </button>
              ))}

              <button onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}>
                  Next
                </button>
            </div>
          )}
        </div>
    </div>
  </div>
  );
}

export default App;
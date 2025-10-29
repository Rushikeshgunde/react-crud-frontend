import React, { useState, useEffect } from 'react';
import './dashboard.css';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const StudentTable = () => {

  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const {id}=useParams();

  useEffect(() => {
    axios.get('http://localhost:3000/')
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, []);

  const addstudent=()=>{
    navigate('/student')
  }

const handledelete=async(id)=>{
  try{
    await axios.delete(`http://localhost:3000/student/${id}`)
    window.location.reload()
    alert('Student delete successfully')
  }catch(err){console.log(err)}
}

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
      </div>
        <button onClick={addstudent} className='add-btn'>Add +</button>

      <div className="table-wrapper">
        <div className="table-header">
          <span>Name</span>
          <span>Email</span>
          <span>Action</span>
        </div>

        {students.map((data, idx) => (
          <div className="table-row" key={idx}>
            <span>{data.Name}</span>
            <span>{data.Email}</span>
            <div className="action-buttons">
              <button onClick={() => navigate(`/update/${data.id}`)} className="update-btn">Update</button>
              <button onClick={(e)=>handledelete(data.id)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default StudentTable;

import React, { useState } from 'react'
import './Student.css'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const Student = () => {

  const navigate=useNavigate()

 const [name,setname]=useState('')
 const [email,setemail]=useState('')
   const [error, setError] = useState("");

 const handlesubmit=(event)=>{
  event.preventDefault();

 // Validation
    if (!name.trim() || !email.trim()) {
      setError("Name and Email cannot be empty!");
      return;
    }

  axios.post('http://localhost:3000/student',{name,email})
  .then(res=>{
    console.log(res)
    navigate("/")
  }).catch(err=>{console.log(err)})
  alert('Student Added Successfully')
 }
  return (
   
   
    <form onSubmit={handlesubmit} >
      <h2  > Add Student</h2>
      <label htmlFor="name">Name</label>
      <input 
      onChange={e=>
        {
          setname(e.target.value)
          setError("")
        }} 
      id='name' 
      type="text"
      placeholder="Enter student name"
      
       />

      <label htmlFor="email">Email</label>
      <input
      onChange={e=>{
        setemail(e.target.value)
        setError("");
      }} 
      id='email'
       type="email"
        placeholder="Enter student email" />

       {/* Show Error Message */}
      {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}
      <button type="submit">Submit</button>
    </form>
    
  )
}

export default Student;
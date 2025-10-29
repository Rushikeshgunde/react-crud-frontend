import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const Update = () => {

  const navigate=useNavigate();

  const {id}=useParams()

  const [name, setname]=useState('');
  const [email,setemail]=useState('')

  useEffect(()=>{
    axios.get(`http://localhost:3000/student/${id}`)
    .then(res=>{
      setname(res.data.Name)
      setemail(res.data.Email)
    }).catch(err=>console.log(err))
  },[id])

  const handlesubmit=(event)=>{
    event.preventDefault();
    axios.put(`http://localhost:3000/student/${id}`,{name,email})
    .then(res=>{console.log(res)
      navigate('/')
      

    }).catch(err=>{console.log(err)})
    alert('Student updated successfully')
  }

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <h2> Update Student</h2>
        <label htmlFor="name">Name</label>
        <input
        value={name}
         onChange={e=>setname(e.target.value)}
          id='name' 
          type="text" 
          placeholder="Enter student name" />

        <label htmlFor="email">Email</label>
        <input
        value={email}
         onChange={e=>setemail(e.target.value)} 
         id='email' 
         type="email"
          placeholder="Enter student email" />
        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default Update
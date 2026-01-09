import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function SignpForm(){
  const navigate = useNavigate();
  const[value, setValue]= useState ({
    fullName: "",
    admNumber: "",
    gender: "",
    phoneNumber: "",
    email: "",
    age: "",
    password: ""
  });

  function handleChange(e){
    const{name, value:inputValue}=e.target;
    setValue({...value, [name]:inputValue})
  };

  async function handleSubmit(e) {
    e.preventDefault(); // prevent page reload

    try {
      const response = await fetch("http://localhost:5000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value)
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.message);
        navigate("/"); // redirect after successful signup
      } else {
        alert(data.message); // show error message
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  }

  return(
    <section className="sign">
      <h2>SignUp Form</h2>
      <h4>Fill in your details to gain full access to the system</h4>

      <form onSubmit={handleSubmit}>
      <label htmlFor="name">Full Name:</label>
      <input type="text"
      name="fullName"
      value={value.fullName}
      onChange={handleChange} required/>
      <br />

      <label htmlFor="admNumber">Admsion Number:</label>
      <input type="text"
      name="admNumber"
      value={value.admNumber}
      onChange={handleChange} required/>
      <br />

      <label htmlFor="gender">Gender:</label>
      <select required
      name="gender"
      value={value.gender}
      onChange={handleChange}
      >
        <option value="">--Select Gender</option> 
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
        </select>
        <br />

        <label htmlFor="phoneNumber">Phone Number:</label>
      <input type="tel"
      name="phoneNumber"
      value={value.phoneNumber}
      onChange={handleChange} required/>
      <br />

      <label htmlFor="email">Email:</label>
      <input type="email"
      name="email"
      value={value.email}
      onChange={handleChange} required />
      <br />

      <label htmlFor="age">Age</label>
      <input type="number"
      name="age"
      value={value.age}
      onChange={handleChange} required />
      <br />

      <label htmlFor="password">Password</label>
      <input type="password"
      name="password"
      value={value.password}
      onChange={handleChange} required />

      <button type="submit">Submit</button>
      </form>
    </section>
  );
    
}
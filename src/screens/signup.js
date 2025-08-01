// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom';
// import { useState } from 'react';

// export default function Signup() {
//     let navigate = useNavigate();

//     const [Credentials, setCredentials] = useState({
//         name: "",
//         email: "",
//         password: "",
//         geolocation: ""
//     });

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const response = await fetch("http://localhost:5000/api/createuser", {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 name: Credentials.name,
//                 email: Credentials.email,
//                 password: Credentials.password,
//                 location: Credentials.geolocation
//             })
//         });
//         const json = await response.json();
//         console.log(json);

//         if (json.success) {
//             navigate("/");
//         } else {
//             alert("Invalid credentials");
//         }
//     }

//     const onChange = (e) => {
//         setCredentials({ ...Credentials, [e.target.name]: e.target.value });
//     }

//     return (
//         <>
//         <div className="container mt-5">
//             <form onSubmit={handleSubmit }>
//                 <div className="form-group mb-3">
//                     <label htmlFor="name" className="form-label mb-0">Name</label>
//                     <input type="text" className="form-control" name='name' value={Credentials.name} onChange={onChange} placeholder="Enter Your Name" />
//                 </div>
//                 <div className="form-group mb-3">
//                     <label htmlFor="exampleInputEmail1">Email address</label>
//                     <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='email' value={Credentials.email} onChange={onChange} placeholder="Enter email" />
//                 </div>
//                 <div className="form-group mb-3">
//                     <label htmlFor="exampleInputPassword1">Password</label>
//                     <input type="password" className="form-control" id="exampleInputPassword1" name='password' value={Credentials.password} onChange={onChange} placeholder="Password" />
//                 </div>
//                 <div className="form-group mb-3">
//                     <label htmlFor="exampleInputPassword1">Address</label>
//                     <input type="text" className="form-control" id="exampleInputPassword1" name='geolocation' value={Credentials.geolocation} onChange={onChange} placeholder="Address" />
//                 </div>
//                 <button type="submit" className="btn btn-success mt-3">Submit</button>
//                 <Link to="/login" className="btn btn-danger mt-3 ms-3">Sign In</Link>
//             </form>
//         </div>
//         </>
//     )
// }

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  let navigate = useNavigate();

  const [Credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    geolocation: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/createuser", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: Credentials.name,
        email: Credentials.email,
        password: Credentials.password,
        location: Credentials.geolocation
      })
    });
    const json = await response.json();
    if (json.success) {
      navigate("/login");
    } else {
      alert("Invalid credentials");
    }
  }

  const onChange = (e) => {
    setCredentials({ ...Credentials, [e.target.name]: e.target.value });
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ minWidth: '350px', maxWidth: '450px', width: '100%' }}>
        <h2 className="mb-4 text-center">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={Credentials.name}
              onChange={onChange}
              placeholder="Enter Your Name"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={Credentials.email}
              onChange={onChange}
              placeholder="Enter email"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={Credentials.password}
              onChange={onChange}
              placeholder="Password"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="geolocation" className="form-label">Address</label>
            <input
              type="text"
              className="form-control"
              name="geolocation"
              value={Credentials.geolocation}
              onChange={onChange}
              placeholder="Enter your address"
              required
            />
          </div>
          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-success">Sign Up</button>
            <Link to="/login" className="btn btn-outline-primary">Already have an account? Sign In</Link>
          </div>
        </form>
      </div>
    </div>
  );
}


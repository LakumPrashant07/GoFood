// import React from 'react'
// import { useState } from 'react';
// import { Link , useNavigate} from 'react-router-dom';

// export default function Login() {
//   const [Credentials, setCredentials] = useState({
//     email: "",
//     password: "",
//   });

//   let navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const response = await fetch("http://localhost:5000/api/loginuser", {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({
//         email: Credentials.email,
//         password: Credentials.password,
//       })
//     });
//     const json = await response.json();
//     console.log(json);

//     if (!json.success) {
//       alert("Invalid credentials");
//     }

//     if (json.success) {
//       localStorage.setItem('userEmail', Credentials.email);
//       localStorage.setItem('authToken', json.authToken);
//       navigate("/");
//     }
//   }

//   const onChange = (e) => {
//     setCredentials({ ...Credentials, [e.target.name]: e.target.value });
//   }

//   return (
//     <>
//       <div className="container mt-5">
//         <form onSubmit={handleSubmit}>
//           <div className="form-group mb-3">
//             <label htmlFor="exampleInputEmail1">Email address</label>
//             <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" name='email' value={Credentials.email} onChange={onChange} placeholder="Enter email" />
//           </div>
//           <div className="form-group mb-3">
//             <label htmlFor="exampleInputPassword1">Password</label>
//             <input type="password" className="form-control" id="exampleInputPassword1" name='password' value={Credentials.password} onChange={onChange} placeholder="Password" />
//           </div>
//           <button type="submit" className="btn btn-success mt-3">Login</button>
//           <Link to="/createuser" className="btn btn-danger mt-3 ms-3">Sign Up</Link>
//         </form>
//       </div>
//     </>
//   )
// }

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [Credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/loginuser", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: Credentials.email,
        password: Credentials.password,
      })
    });
    const json = await response.json();
    if (!json.success) {
      alert("Invalid credentials");
    }
    if (json.success) {
      localStorage.setItem('userEmail', Credentials.email);
      localStorage.setItem('authToken', json.authToken);
      navigate("/");
    }
  }

  const onChange = (e) => {
    setCredentials({ ...Credentials, [e.target.name]: e.target.value });
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ minWidth: '350px', maxWidth: '400px', width: '100%' }}>
        <h2 className="mb-4 text-center">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
            <input 
              type="email" 
              className="form-control" 
              id="exampleInputEmail1" 
              name="email" 
              value={Credentials.email} 
              onChange={onChange} 
              placeholder="Enter email" 
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              id="exampleInputPassword1" 
              name="password" 
              value={Credentials.password} 
              onChange={onChange} 
              placeholder="Password" 
              required
            />
          </div>
          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-success">Login</button>
            <Link to="/createuser" className="btn btn-outline-primary">Create Account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}


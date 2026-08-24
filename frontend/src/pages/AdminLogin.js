import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleLogin=(e)=>{

    e.preventDefault();

    if(email==="admin@easystay.com" && password==="admin123"){

      alert("Admin Login Successful");

      navigate("/admin");

    }

    else{

      alert("Invalid Admin Credentials");

    }

  };

  return(

<div
style={{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"#f2f2f2"
}}
>

<div
style={{
width:"400px",
padding:"30px",
background:"white",
borderRadius:"10px",
boxShadow:"0 0 10px gray"
}}
>

<h1>👨‍💼 Admin Login</h1>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Admin Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"15px"}}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"20px"}}
/>

<button
style={{
width:"100%",
padding:"12px",
background:"#222",
color:"white",
border:"none"
}}
>

Login

</button>

</form>

</div>

</div>

);

}

export default AdminLogin;
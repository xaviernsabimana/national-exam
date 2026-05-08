import {useState} from "react";
import {Link} from "react-router-dom";
import api from "./api";
function Signup(){
    const[username,setUserName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const handleSignup=async(e)=>{
        e.preventDefault();
        try{
            await api.post('/signup',{
                username,email,password,
            });
            alert("User registed");
            setUserName(""); setEmail(""); setPassword("");
        }
        catch(err){
            alert("signup failed");
        }
         }
        return(
            <div>
            <div><h1>signup</h1>
            <form onSubmit={handleSignup}>
            <input type='text'
            placeholder="username"
            value={username} onChange={(e)=>setUserName(e.target.value)}/>

                <input type='text'
            placeholder="Email"
            value={email} onChange={(e)=>setEmail(e.target.value)}/>
             
                 <input type='password'
            placeholder="password"
            value={password} onChange={(e)=>setPassword(e.target.value)}/>
      <button>Signup</button>
            </form>
                 <p>already Have account</p>
                   <Link to="/">Login</Link>
             </div>
            </div>
        )
   
}
export default Signup;
import {useState} from "react";
import {Link} from "react-router-dom";
import {api} from "./api";
function Sugnup(){
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const handleSignup=async(e)=>{
        e.preventDefault();
        try{
            const res=await api.post('/signup',{
                name,email,password,
            });
            alert("User registered");
            setName(""); setEmail(""); setPassword("");
        }
        catch(err){
            alert("signup failed");
        }
        return(
            <div>
            <div><h1>signup</h1>
            <form onSubmit={handleSignup}>
            <input type='text'
            placeholder="name"
            value={name} onChange={(e)=>setName(e.target.value)}/>

                <input type='text'
            placeholder="Email"
            value={Email} onChange={(e)=>setEmail(e.target.value)}/>
             
                 <input type='password'
            placeholder="password"
            value={password} onChange={(e)=>setName(e.target.value)}/>
      
            </form>
            <butto>Signup</butto>
                 <p>already Have account</p>
                   <Link to="/">Login</Link>
             </div>
            </div>
        )
    }
}
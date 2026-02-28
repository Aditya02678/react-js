


import {useEffect, useState} from "react"

import { useNavigate } from "react-router-dom";

function login() {

    const [userName,setUserName] = useState("");

    const[password,setPassword] = useState("")

    const[err,setErr] = useState("")

    const navigate = useNavigate();

    useEffect(()=>{ 

        let token= localStorage.getItem('token')

        if(token){
            navigate('/product')
        }

    },[])

    async function handleLogin() {


        let res= await  fetch('http://localhost:5000/api/auth/login' , {


        method :"POST",

        headers: {
        

        "Content-Type" : "application/json"
        
        },

        body: JSON.stringify({
            
            username:userName,
            password:password
        })

} );




let data = await res.json();  


if (res.status == 200) {
   setUserName("")
   setPassword("")
   setErr("")
   localStorage.setItem("token",data.token)
   navigate('/product')




} 

else{
   setErr(data.message)

}
console.log(data)

}










    return (
        <div>
            <h1>Login</h1>
         
        <p>{err}</p>

      <input type ="text" placeholder= "Enter your name" value={userName} onChange={(e)=> setUserName(e.target.value)}/>

            <br/>
        <input type ="text" placeholder= "Enter your password" value={password} onChange={(e)=> setPassword(e.target.value)} />

           
                <br/>

            <button onClick={()=>handleLogin()} > 
                login
            </button>


            
        </div>
    );
}

export default login;













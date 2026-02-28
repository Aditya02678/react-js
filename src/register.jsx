
import {useState} from "react"

import { useNavigate } from "react-router-dom";

function register() {

    const [userName,setUserName] = useState("");

    const[password,setPassword] = useState("")

    const[err,setErr] = useState("")

    const navigate = useNavigate();

    async function handleRegister() {


        let res= await  fetch(' http://localhost:5000/api/auth/register' , {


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
   navigate('/login')


} 

else{
   setErr(data.message)

}
console.log(data)

}










    return (
        <div>
            <h1>Register</h1>
         
        <p>{err}</p>

      <input type ="text" placeholder= "Enter your name" value={userName} onChange={(e)=> setUserName(e.target.value)}/>

            <br/>
        <input type ="text" placeholder= "Enter your password" value={password} onChange={(e)=> setPassword(e.target.value)} />

           
                <br/>

            <button onClick={()=>handleRegister()} > 
                Register
            </button>


            
        </div>
    );
}

export default register;
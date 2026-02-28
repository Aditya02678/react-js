import { useState } from "react"

import { useEffect } from "react"


function ToDosApi(){
     const [showModal,setshowModal]=useState(true)
     const[selectedTodo,setSelectedTodo]=useState({})   
     
    const [todos,setTodos] = useState([])

    const [inputTitle,setInputTitle]=useState("")

    const [updateInputTitle,setUpdateInputTitle]=useState("")


    async function fetchTodos() {

        let res= await fetch('http://localhost:5000/api/todo');


        let data= await res.json();

        setTodos(data)

        
    }

    async function Addtodo() {


        let res= await fetch('http://localhost:5000/api/todo/' ,{


        method :"POST",

        headers: {
        

        "Content-Type" : "application/json"
        
        },

        body: JSON.stringify({title:inputTitle})

} );

let data = await res.json();  


fetchTodos()

console.log(data,"data")

}



    
function handleTitle(e){


  console.log(e.target.value)

  setInputTitle(e.target.value)
}



async function handledelete(id) {

    let res= await fetch(`http://localhost:5000/api/todo/${id}` ,{

        method :"DELETE",
    })
    
    let data = await res.json();  


fetchTodos()

console.log(data,"data")
}



async function handleEdit(ele) {

    setSelectedTodo(ele)

    setshowModal(true)

   
}
async function handleSave() {


let res = await fetch(`http://localhost:5000/api/todo/${selectedTodo._id}`, {

    method :"PUT",
    headers: {
        "Content-Type" : "application/json"
    },
    body: JSON.stringify({title:updateInputTitle})
})

let data = await res.json();
    setshowModal(false)


fetchTodos()

}





     useEffect(() => {


            fetchTodos()
        },[])


    return(

        <div>
            

        <h1>This is todos api</h1>
          <div className="d-flex align-items-center justify-content-center mb-3 gap-3">

   <input type="text" placeholder="enter the title" onChange={(e)=> handleTitle(e)} />


       <button className="btn btn-primary gap-3" onClick={()=>Addtodo()}>

        Add
       </button>



  </div>

{
    showModal ?(

<div class="modal d-block" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Modal title</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" onClick={()=>setshowModal(false)}  ></button>
      </div>
      <div class="modal-body">
<label htmlFor="">Updated title</label>
<input type="text"  placeholder="Enter the updated title " onChange={(event)=> setUpdateInputTitle(event.target.value) } />
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal"  onClick={()=>setshowModal(false)}>Close</button>
        <button type="button" class="btn btn-primary" onClick= {()=>handleSave()}>Save changes</button>
      </div>
    </div>
  </div>
</div>


    ): null
}






        {

            todos.map((ele,index) => (


                <div className='d-flex justify-content-center'>

                <h1>{ele.title}</h1>


                <button className="btn btn-primary m-1" onClick={()=>handleEdit(ele)}  >Edit</button>

                <button className="btn btn-danger m-1 " onClick={()=>handledelete(ele._id)}>Delete</button>

                </div>

          


            ))




        }


       

      </div>




    )



}

export default ToDosApi;
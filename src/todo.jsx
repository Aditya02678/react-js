import React from "react";
import { useState } from "react";
import EachTodo from "./eachtodo";
import "./todo.css";

function toDos(){


     const [todo,settodo]=useState([


{
 id:1,

title:"wake up early in the mornning ",


completed:true


},



{

  id:2,

title:"exercise time",

completed:false



}

     ])


     const [showModal,setshowModal]=useState(false)
    const [inputTitle,setinputTitle]=useState("")

    const [selectedTodo,setSelectedTodo]=useState({})
    const [updateInputTitle,setUpdateInputTitle]=useState("")


function handleCheckbox(pos){


  let newData= [...todo]


  newData[pos].completed =!newData[pos].completed


  console.log(newData)

  settodo(newData)

}






function handleModal(index){

  setshowModal(true)


  setSelectedTodo(todo[index])
}


function handleDelete(pos){


 let filtered = todo.filter((ele,index)=> pos !==index);

settodo(filtered)
}





function Addtodo(){

console.log(inputTitle)

let newData= [...todo, {title:inputTitle}]
settodo(newData)
}



function handleClose(){


  setshowModal(false)
}



function handleTitle(e){


  console.log(e.target.value)

  setinputTitle(e.target.value)
}


function handleUpdateTitle(event){

setUpdateInputTitle(event.target.value)

}


function handleSave(){

console.log(selectedTodo)


let title= {...selectedTodo,title :updateInputTitle}

console.log(title)
 

let filteredData= todo.map((ele,index)=>ele.id !== selectedTodo.id)


console.log (filteredData)


settodo([title,...filteredData])

setshowModal(false)
}






    return(



  <div>
    
   




      
  
  <h1 className="text-center color-pink" >

To Do List


  </h1>
  
  
  <div class="content" className="d-flex align-items-center justify-content-center mb-3 gap-3">

   <input type="text " placeholder="enter the title" onChange={(e)=> handleTitle(e)} />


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
        <h5 class="modal-title">Update title</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">

        <input type="text" placeholder="Enter the updated tiltle" onChange={(event)=> handleUpdateTitle(event) } />
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal " onClick={()=> handleClose()}>Close</button>
        <button type="button" class="btn btn-primary" onClick={()=>handleSave()}>Save changes</button>
      </div>
    </div>
  </div>
</div>
        ):null
        



      }

   {

    todo.map((ele,index)=>  (






      <EachTodo element={ele} index={index} handleDelete={handleDelete} handleModal={handleModal} handleCheckbox={handleCheckbox}/>



    




    )




    )
   }



  </div>


    )

}

export default toDos;



function EachTodo({element,index ,handleDelete,handleModal,handleCheckbox}){

return(
     





      <div className="d-flex align-items-center justify-content-center mb-2 gap-3">





        <input type="checkbox"checked={element.completed ? true :false }  onChange={()=>handleCheckbox(index)}/>

        <p className="text-center">
              
              {element.title}

        </p>
      
        <button className=" btn btn-primary " onClick={()=>handleModal(index)} >Edit</button>


        <button className="btn btn-danger " onClick={()=>handleDelete(index)} >Delete</button>

      </div>


)


}

export default EachTodo;


import { useState, useEffect} from "react"
import { Link } from "react-router-dom"
import { userData } from "./userContext"
import { useContext } from "react"



function Products(){

      let {testing} = useContext(userData)

      console.log(testing,"testing in products")
  

const[products,setProducts]=useState([])

useEffect(()=>{

fetchProducts()


},[])



async function fetchProducts(){

let res = await fetch('https://dummyjson.com/products')

let data = await res.json()



setProducts(data.products)

}

useEffect(()=>{


fetchProducts()




} ,[])



console.log(products,"product")


return(

<div>
<h1>products 

</h1>


<div className="row">

{





    products.map((ele,index)=>(
        



      <div class="card col-6 col-sm-6 col-md-4 col-lg-3" >
        <Link to={`/product-detail/${ele.id}`}>
  <img src={ele.images[0]} class="card-img-top" alt="..."/>
  </Link>
  <div class="card-body">

    <h5 class="card-title">{ele.title}</h5>
    <p class="card-titles">{ele.description}</p>

    <a href="#" class="btn btn-primary">Add to cart</a>
  </div>
</div>

    ))
}







</div>
</div>

)



}













export default Products;
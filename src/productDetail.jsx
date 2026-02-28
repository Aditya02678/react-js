
import { useParams } from "react-router-dom";
import { useEffect} from "react"

import { useState} from "react"


function ProductDetail() {

    const{id}=useParams()


const[products,setProducts]=useState({})





    console.log(id,'id in the product detail')


async function fetchProduct(){

    let res = await fetch(`https://dummyjson.com/products/${id}`)

    let data = await res.json()


    setProducts(data)


console.log(data,'data in the product detail');

}

useEffect(()=>{


fetchProduct()


} ,[])



return(


    <div>

    <h1>ProductDetail</h1>


    <img src={products.images?.[0]}  width={"100px"}   />


        <h1>{products.title}</h1>




    <p>{products.price}</p>



</div>

)





}





export default ProductDetail;
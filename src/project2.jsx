
import React, { useState } from 'react';




function Project2(){

    const [project2, setProject2] = useState([

        {

            title: "resume assignment ",

            description:"Here i used react to create my resume"

        }

        ,
        {

            title:"todo list",

            description:"here i used js to create  todo list"

        }
    ]);



    return(

    <div>
 <h1>Project2</h1>
 
 
 {
        project2.map((ele,index) => (


            <>
                <h2>{ele.title}</h2>
                <p>{ele.description}</p>


    </>

        )



    

                )        







    }


    </div>



    )

}





export default Project2

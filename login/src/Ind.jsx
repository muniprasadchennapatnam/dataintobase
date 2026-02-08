import React from "react";
import { useEffect, useState } from "react";



function Ind() {
  const [name, setName]=useState("")
  const [place, setPlace]=useState("")
  // console.log(name,price);
  const proData={name,place}
  const data=async(e)=>{
    e.preventDefault()
    console.log(proData)
    const response=await fetch("http://localhost:5000/prodects/add-pro",{
      method:"POST",
      headers:{
        "Content-Type":"Application/json"
      },
      body:JSON.stringify(proData)
    })
  }
const menu=async () =>{
  try{
  const d = await fetch("http://localhost:5000/prodects/getobj")
  const c=await d.json()
  return c
 
  }
  catch(e){
      console.log("error",e)
  }

}
useEffect(()=>{
  menu()
},[])


  return (
    <div>
    <form onSubmit={data}>
    <div className="sec">
    <div className ="login">
     <div className="head">
      <h4>enter details</h4>
     </div>
     <input type="text" placeholder="prodect name" name = "name" onChange={(e)=>setName(e.target.value)}/>
     <input type="text" placeholder="enter price" name = "place" onChange={(e)=>setPlace(e.target.value)}/>
    
     <div className="submit">
     <button  type="submit">submit</button>
      
      </div>
    </div>

    </div>
    </form>
    
    </div>
  )

}

export default Ind